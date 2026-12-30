#!/usr/bin/env python3
"""Deterministic Base AI Study regression runner, no AI or publishing."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
from impact import BROWSER, STATE, select

def git(repo, *args):
    return subprocess.check_output(["git","-C",str(repo),*args],text=True).strip()

def run_one(repo, output, name, command, timeout):
    start=time.monotonic()
    path=output/(name.replace(":", "_").replace("/", "_")+".log")
    state="INCOMPLETO"
    exit_code=None
    with path.open("w",encoding="utf-8") as log:
        print("Comando:",*command,file=log,flush=True)
        try:
            result=subprocess.run(command,cwd=repo,stdout=log,stderr=subprocess.STDOUT,
                                  timeout=timeout,check=False)
            exit_code=result.returncode
            state="SUPERADO" if exit_code==0 else "FALLO"
        except subprocess.TimeoutExpired:
            print("Tiempo agotado.",file=log)
        except OSError as exc:
            print("No se pudo ejecutar:",str(exc),file=log)
    if state=="FALLO":
        contents=path.read_text(encoding="utf-8",errors="replace")
        if "TimeoutError:" in contents or "Executable doesn't exist" in contents or "TargetClosedError:" in contents or "ModuleNotFoundError:" in contents:
            state="INCOMPLETO"
    return {"name":name,"result":state,"exit_code":exit_code,
            "seconds":round(time.monotonic()-start,1),"log":path.name}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--repo",type=Path,required=True)
    p.add_argument("--expected-sha",required=True)
    p.add_argument("--output",type=Path,required=True)
    p.add_argument("--base-sha",help="SHA validado de referencia; sin él se ejecuta la batería completa explícita.")
    options=p.parse_args()
    repo=options.repo.resolve()
    output=options.output.resolve()
    if output.is_relative_to(repo):
        p.error("El directorio de resultados debe quedar fuera del checkout.")
    head=git(repo,"rev-parse","HEAD")
    if not re.fullmatch(r"[a-f0-9]{40}",options.expected_sha) or head != options.expected_sha:
        p.error("HEAD no corresponde al SHA esperado.")
    if git(repo,"status","--porcelain"):
        p.error("El checkout tiene cambios locales. Ejecutar sobre una copia limpia.")
    output.mkdir(parents=True,exist_ok=True)
    tests=sorted(str(x.relative_to(repo)) for x in (repo/"tests").glob("*.test.cjs"))
    base=options.base_sha
    files=[]
    reasons=[]
    selected=None
    if base:
        base=git(repo,"rev-parse","--verify",base+"^{commit}")
        files=git(repo,"diff","--name-only",base,head).splitlines()
        selected,reasons=select(repo,base,head,files)
    mode="completo" if selected is None else "por_impacto"
    all_jobs={}
    for test in tests:all_jobs["node:"+test]=(["node","--test",test],180)
    all_jobs["node_campus_ui"]=(["node","--test","--test-name-pattern=Campus renderer|Static HTML loads|Study shell|Landing page assets|campus shell loads|lesson banner scrolls","tests/campus.test.cjs"],90)
    all_jobs["node_static"]=(["node","--test","--test-name-pattern=Navigation exposes|Pages hides tutor","tests/pages.test.cjs"],60)
    for name in BROWSER:
        all_jobs[name]=([sys.executable,"-u","tests/"+name+".py"],720 if name=="qa_competencias" else 420)
    all_jobs["qa_pages_smoke"]=([sys.executable,"-u","tests/qa_pages.py","--smoke-only"],90)
    all_jobs[STATE[0]]=(["node",str(Path(__file__).with_name("progress_state.cjs"))],60)
    all_jobs[STATE[1]]=([sys.executable,"-u",str(Path(__file__).with_name("progress_guard.py"))],300)
    all_jobs["qa_impact"]=([sys.executable,"-u","qa/test_impact.py"],45)
    if (repo/"qa/i18n/gate.py").is_file():
        all_jobs["qa_i18n_gate"]=([sys.executable,"-u","qa/i18n/release.py"],420)
    if selected is None:
        selected=set(all_jobs)-{"node_campus_ui","node_static","qa_pages_smoke"}
    # A full suite supersedes its own subset; never execute both.
    if "qa_pages" in selected:selected.discard("qa_pages_smoke")
    if "node:tests/campus.test.cjs" in selected:selected.discard("node_campus_ui")
    if "node:tests/pages.test.cjs" in selected:selected.discard("node_static")
    jobs=[(name,*all_jobs[name]) for name in sorted(selected)]
    omitted=sorted(set(all_jobs)-selected)
    print("QA scope:",mode,"base:",base,"changed:",files,"selected:",sorted(selected),"omitted:",omitted,"reasons:",reasons,flush=True)
    results=[]
    for name,cmd,timeout in jobs:
        print("Ejecutando",name,flush=True)
        item=run_one(repo,output,name,cmd,timeout)
        results.append(item)
        print(item,flush=True)
        if item["result"]!="SUPERADO":
            lines=(output/item["log"]).read_text(encoding="utf-8",errors="replace").splitlines()
            relevant=[line for line in lines if "QA-005-08" in line or "not ok" in line or "AssertionError" in line]
            print("BAI_FAILURE_DETAIL",name,flush=True)
            for line in (relevant[:20] or lines[-12:]):
                # Avoid interpreting stdout as runner commands.
                print("  "+line[:800],flush=True)
    unchanged=(git(repo,"rev-parse","HEAD")==head and not git(repo,"status","--porcelain"))
    status=("VALIDACION_INCOMPLETA" if not unchanged or any(r["result"]=="INCOMPLETO" for r in results) else
            "FALLOS_AUTOMATICOS" if any(r["result"]=="FALLO" for r in results) else "REGRESIONES_SUPERADAS")
    report={"schema":2,"timestamp_utc":dt.datetime.now(dt.timezone.utc).isoformat(),
            "sha":head,"tree":git(repo,"rev-parse",head+"^{tree}"),"checkout_unchanged":unchanged,
            "automated_status":status,"independent_qa":"PENDIENTE","publication":"NO_AUTORIZADA",
            "scope":mode,"base_sha":base,"changed_files":files,"omitted_checks":omitted,"scope_reasons":reasons,"checks":results,"run_id":os.environ.get("GITHUB_RUN_ID"),"ref":os.environ.get("GITHUB_REF")}
    (output/"report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    md=["# Base AI Study · Regresiones automáticas","",f"SHA: `{head}`",f"Árbol: `{report['tree']}`",
        f"Estado automático: **{status}**",f"Alcance: **{mode}** · Base: {base or 'batería completa explícita'}",f"Pruebas no repetidas: {len(omitted)}",f"QA independiente: **PENDIENTE**. Publicación no autorizada.","",
        "| Prueba | Resultado | Tiempo (s) | Log |","|---|---|---:|---|"]
    for row in results:
        md.append(f"| {row['name']} | {row['result']} | {row['seconds']} | {row['log']} |")
    md.extend(["","Estos resultados no acreditan QA independiente, pedagogía, dispositivo físico ni autorización de publicación."])
    (output/"report.md").write_text("\n".join(md)+"\n",encoding="utf-8")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"],"a",encoding="utf-8") as summary:
            summary.write("\n".join(md)+"\n")
    print("BAI_CI_RESULT "+json.dumps(report,ensure_ascii=False,separators=(",",":")),flush=True)
    return 0 if status=="REGRESIONES_SUPERADAS" else 1

if __name__=="__main__":
    sys.exit(main())
