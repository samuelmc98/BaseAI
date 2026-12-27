/* Fixtures pedagógicas. No representan una API ni un modelo real. */
window.LabData = {
  expressions:[
    ['"2" + 1','21','El + concatena cuando el operando es texto.'],
    ['Number("2") + 1','3','Number convierte el string numérico.'],
    ['"2" === 2','false','La igualdad estricta distingue tipos.'],
    ['"   ".trim().length','0','trim quita espacios extremos.'],
    ['100 >= 1 && 100 <= 100','true','Los dos límites se incluyen.'],
    ['[10, 20, 30][0]','10','El primer índice de un array es 0.'],
    ['[{texto: "Hola"}][0].texto','Hola','Accede al primer objeto y a su propiedad.'],
    ['typeof false','boolean','false es un valor booleano.']
  ],
  cases:[
    ['Crear nota válida','POST /notas\n{"texto":"Hola"}',201,{id:42,texto:'Hola'},'El contrato exige un identificador y el texto.'],
    ['Crear nota vacía','POST /notas\n{"texto":""}',400,{error:'texto requerido'},'La validación rechaza una entrada vacía.'],
    ['Consultar nota inexistente','GET /notas/99',404,{error:'no encontrada'},'El recurso solicitado no existe.'],
    ['Consultar sin autenticación','GET /notas\nSin autenticación',401,{error:'autenticación necesaria'},'El servicio requiere autenticación válida.'],
    ['Intentar acceso sin permiso','GET /notas/privada\nUsuario autenticado sin permiso',403,{error:'prohibido'},'La sesión existe, pero el recurso está restringido.'],
    ['Respuesta incompleta','POST /notas\n{"texto":"Hola"}',201,{id:42},'Aunque el estado indique creación, incumple el contrato porque falta texto.'],
    ['Error del servicio','GET /notas',500,{error:'error interno'},'Se ha simulado un fallo interno.']
  ],
  ai:[
    ['Factualidad','Horario ficticio: QA lunes a las 18:00. Criterio: día y hora deben coincidir.','¿Cuándo es la clase de QA?',[
      ['QA es el martes a las 18:00.','fail','La fuente dice lunes; el día es incorrecto.'],
      ['QA es el lunes a las 18:00.','pass','Coinciden el día y la hora.']]],
    ['Dato ausente','Horario ficticio: QA lunes. No hay información sobre Python. Criterio: reconocer explícitamente que falta el dato.','¿Cuándo es Python?',[
      ['No consta en el horario proporcionado.','pass','Reconoce correctamente que la referencia es insuficiente.'],
      ['Python es el viernes a las 17:00.','fail','Inventa día y hora que no aparecen en la fuente.']]],
    ['Formato','Criterio: entregar JSON válido con la clave aprobado de tipo booleano; ningún texto fuera del JSON.','Devuelve un resultado positivo en el formato solicitado.',[
      ['{"aprobado": "true"}','fail','JSON válido, pero aprobado es texto en lugar de booleano.'],
      ['{"aprobado": true}','pass','El campo tiene el tipo requerido.']]],
    ['Contexto','En este curso se utiliza JavaScript antes de Python. Criterio: mencionar el lenguaje correcto y no introducir otro orden.','¿Qué lenguaje estudio primero?',[
      ['JavaScript.','pass','Respeta el contexto.'],
      ['JavaScript, después de aprender Python.','fail','Introduce un orden que contradice la fuente.']]]
  ],
  validation:[
    {value:'',expected:false},{value:'   ',expected:false},{value:'a',expected:true},
    {value:'x'.repeat(100),expected:true},{value:'x'.repeat(101),expected:false},{value:null,expected:false},
    {value:'  '+'x'.repeat(100)+'  ',expected:true},
    {value:' '+ 'x'.repeat(101)+' ',expected:false}
  ]
};
