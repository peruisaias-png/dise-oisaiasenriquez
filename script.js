const preguntas = [
  "¿Qué situación, necesidad o dificultad te gustaría mejorar mediante el diseño?",
  "¿A quién afecta principalmente esta situación? Describe a tu público.",
  "¿Por qué es importante atender esta situación? ¿Qué consecuencias observas?",
  "¿Qué pregunta podría orientar tu proyecto de diseño?",
  "¿Qué primera solución o enfoque creativo te gustaría explorar?"
];
const pistas = [
  "Piensa en algo que observes en tu institución, barrio, casa o entorno digital.",
  "Imagina una persona concreta: edad aproximada, contexto y necesidad. No incluyas datos privados.",
  "Describe qué ocurre si el problema continúa y por qué merece atención.",
  "Puedes comenzar con: ¿Cómo podríamos ayudar a [público] a [necesidad] mediante [diseño]?",
  "No necesitas tener la solución final. Escribe una idea inicial que luego puedas probar."
];
let etapa = 0;
let respuestas = ["","","","",""];
let estudiante = {codigo:"",curso:"",apellidos:"",nombres:""};
const $ = id => document.getElementById(id);

function agregarMensaje(texto, tipo){
  const div = document.createElement("div");
  div.className = "burbuja " + tipo;
  div.textContent = texto;
  $("chat").appendChild(div);
  $("chat").scrollTop = $("chat").scrollHeight;
}
function actualizar(){
  const porcentaje = Math.round((respuestas.filter(x=>x.trim()).length/5)*100);
  $("barraProgreso").style.width = porcentaje + "%";
  $("textoProgreso").textContent = respuestas.filter(x=>x.trim()).length + " de 5 etapas completadas";
  $("estado").textContent = porcentaje===100 ? "Ficha completa" : "Etapa " + Math.min(etapa+1,5) + " de 5";
  $("resumenCaso").textContent = respuestas.find(x=>x.trim()) || "Todavía no has registrado respuestas.";
}
function ingresar(){
  estudiante = {codigo:$("codigo").value.trim(),curso:$("curso").value.trim(),apellidos:$("apellidos").value.trim(),nombres:$("nombres").value.trim()};
  if(Object.values(estudiante).some(x=>!x)){ $("saludo").textContent="Completa todos los campos para continuar."; return; }
  $("saludo").textContent="Bienvenido/a " + estudiante.nombres + ". Ya puedes desarrollar tu práctica.";
  $("practica").scrollIntoView({behavior:"smooth"});
}
function enviar(){
  const texto=$("respuesta").value.trim();
  if(!texto){agregarMensaje("Escribe una respuesta antes de enviarla.","mentor");return;}
  if(etapa>=5){agregarMensaje("Ya completaste las cinco etapas. Revisa tu ficha.","mentor");return;}
  respuestas[etapa]=texto;
  agregarMensaje(texto,"estudiante");
  $("respuesta").value="";
  etapa++;
  if(etapa<5){agregarMensaje(preguntas[etapa],"mentor");}
  else{agregarMensaje("¡Excelente! Completaste las cinco etapas. Selecciona «Revisar mi ficha».","mentor");}
  actualizar();
}
function revisar(){
  const datos = [
    ["Código",estudiante.codigo],["Curso",estudiante.curso],
    ["Estudiante",(estudiante.nombres+" "+estudiante.apellidos).trim()],
    ...preguntas.map((p,i)=>["Etapa "+(i+1)+": "+p,respuestas[i]||"Pendiente"])
  ];
  $("contenidoFicha").innerHTML="";
  datos.forEach(([titulo,valor])=>{
    const d=document.createElement("div");d.className="ficha-linea";
    const strong=document.createElement("strong");strong.textContent=titulo+": ";
    const span=document.createElement("span");span.textContent=valor;
    d.append(strong,span);$("contenidoFicha").appendChild(d);
  });
  $("revision").classList.remove("oculto");
  $("revision").scrollIntoView({behavior:"smooth"});
}
function reiniciar(){
  if(!confirm("¿Deseas borrar las respuestas de esta práctica?"))return;
  etapa=0;respuestas=["","","","",""];estudiante={codigo:"",curso:"",apellidos:"",nombres:""};
  ["codigo","curso","apellidos","nombres","saludo"].forEach(id=>$(id).value!==undefined?$(id).value="":$(id).textContent="");
  $("chat").innerHTML='<div class="burbuja mentor">'+preguntas[0]+'</div>';
  $("revision").classList.add("oculto");actualizar();
}
$("btnIngresar").addEventListener("click",ingresar);
$("btnEnviar").addEventListener("click",enviar);
$("btnPista").addEventListener("click",()=>agregarMensaje(pistas[Math.min(etapa,4)],"mentor"));
$("btnPendiente").addEventListener("click",()=>agregarMensaje("Dejaste esta etapa pendiente. Puedes responderla cuando estés listo/a.","mentor"));
$("btnPlantilla").addEventListener("click",()=>{$("respuesta").value="La situación que observo es... Afecta principalmente a... Es importante porque...";$("respuesta").focus();});
$("btnRevisar").addEventListener("click",revisar);
$("btnDescargar").addEventListener("click",()=>{revisar();setTimeout(()=>window.print(),250);});
$("btnReiniciar").addEventListener("click",reiniciar);
actualizar();
