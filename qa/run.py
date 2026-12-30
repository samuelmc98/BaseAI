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

def git(repo, *args):
    return subprocess.check_output(["git","-C",str(repo),*args],text=True).strip()

def run_one(repo, output, name, command, timeout):
    start=time.monotonic()
    path=output/(name+".log")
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
    jobs=[]
    if tests:
        jobs.append(("node",["node","--test",*tests],180))
    else:
        jobs.append(("node",[sys.executable,"-c","raise SystemExit('No hay tests Node')"],5))
    # Known local-only browser suites. New suites must be reviewed before inclusion.
    for name in ("qa_pages","qa_criterio","qa_limites","qa_evidence","qa_competencias","qa_js_practice","qa_semana1_full"):
        if (repo/"tests"/(name+".py")).is_file():
            jobs.append((name,[sys.executable,"-u","tests/"+name+".py"],720 if name=="qa_competencias" else 420))
        elif name=="qa_pages":
            jobs.append((name,[sys.executable,"-c","raise SystemExit('No hay regresión de Pages')"],5))
    jobs.append(("qa_005_08_state",["node",str(Path(__file__).with_name("progress_state.cjs"))],60))
    jobs.append(("qa_005_08",[sys.executable,"-u",str(Path(__file__).with_name("progress_guard.py"))],300))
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
            "checks":results,"run_id":os.environ.get("GITHUB_RUN_ID"),"ref":os.environ.get("GITHUB_REF")}
    (output/"report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    md=["# Base AI Study · Regresiones automáticas","",f"SHA: `{head}`",f"Árbol: `{report['tree']}`",
        f"Estado automático: **{status}**",f"QA independiente: **PENDIENTE**. Publicación no autorizada.","",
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
