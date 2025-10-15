let girando = false;
let saldo = 1000;
let colorSeleccionado = "rojo";


window.onload = () => {
  const numerosDiv = document.getElementById("numeros");
  const rojos = [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35];

  for (let i = 0; i < 37; i++) {
    const segmento = document.createElement("div");
    segmento.textContent = i;


    
    const angulo = (360 / 37) * i;
    segmento.style.transform = `
      rotate(${angulo}deg)
      translate(0, -135px)
      rotate(${-angulo}deg)
    `;

    numerosDiv.appendChild(segmento);
  }

  
  document.querySelectorAll('input[name="tipo"]').forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "color") {
        document.getElementById("apuestaColor").style.display = "block";
        document.getElementById("apuestaNumero").style.display = "none";
      } else {
        document.getElementById("apuestaColor").style.display = "none";
        document.getElementById("apuestaNumero").style.display = "block";
      }
    });
  });
}

function seleccionarColor(color) {
  colorSeleccionado = color;
}

function girarRuleta() {
  if (girando) return;
  const apuesta = parseInt(document.getElementById("apuesta").value);
  if (isNaN(apuesta) || apuesta <= 0 || apuesta > saldo) {
    alert("Apuesta no válida.");
    return;
  }

  girando = true;
  const ruleta = document.getElementById("ruleta");
  
  
  ruleta.style.transition = 'none';
  ruleta.style.transform = 'rotate(0deg)';
  
  
  void ruleta.offsetWidth;
  
  
  const numero = Math.floor(Math.random() * 37); 
  const gradosPorNumero = 360 / 37;
  
  
  const posicionGanadora = numero * gradosPorNumero;
  
  
  const girosCompletos = 5 * 360; 
  const giroFinal = girosCompletos + (360 - posicionGanadora) + (gradosPorNumero / 2);
  
  
  ruleta.style.transition = 'transform 4s cubic-bezier(0.2, 0.8, 0.3, 1)';
  ruleta.style.transform = `rotate(${giroFinal}deg)`;

  setTimeout(() => {
    mostrarResultado(numero, apuesta);
    girando = false;
  }, 4000);
}

function mostrarResultado(numero, apuesta) {
  const color = obtenerColor(numero);
  const paridad = obtenerParidad(numero);
  const docena = obtenerDocena(numero);

  document.getElementById("num").textContent = numero;
  document.getElementById("color").textContent = color;
  document.getElementById("color").style.color = color === 'rojo' ? 'red' : (color === 'negro' ? 'white' : 'green');
  document.getElementById("paridad").textContent = paridad;
  document.getElementById("docena").textContent = docena;

  calcularGanancia(numero, color, apuesta);
}

function calcularGanancia(numero, color, apuesta) {
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  let mensaje = "";
  let ganancia = 0;

  if (tipo === "color") {
    if (color === colorSeleccionado) {
      ganancia = apuesta;
      mensaje = `¡Ganaste ${ganancia} créditos apostando al color ${colorSeleccionado}!`;
    } else {
      ganancia = -apuesta;
      mensaje = `Perdiste ${apuesta} créditos. El color fue ${color}.`;
    }
  } else {
    const numeroApostado = parseInt(document.getElementById("numeroApostado").value);
    if (isNaN(numeroApostado) || numeroApostado < 0 || numeroApostado > 36) {
      alert("Número de apuesta inválido.");
      return;
    }

    if (numeroApostado === numero) {
      ganancia = apuesta * 35;
      mensaje = ` ¡Número exacto! Ganaste ${ganancia} créditos.`;
    } else {
      ganancia = -apuesta;
      mensaje = `Perdiste ${apuesta} créditos. El número fue ${numero}.`;
    }
  }

  saldo += ganancia;
  if (saldo < 0) saldo = 0;

  document.getElementById("saldo").textContent = saldo;
  document.getElementById("mensaje").textContent = mensaje;
  document.getElementById("mensaje").style.color = ganancia > 0 ? "lime" : "red";
}

function obtenerColor(num) {
  if (num === 0) return "verde";
  const rojos = [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35];
  return rojos.includes(num) ? "rojo" : "negro";
}

function obtenerParidad(num) {
  if (num === 0) return "ninguna";
  return num % 2 === 0 ? "par" : "impar";
}

function obtenerDocena(num) {
  if (num === 0) return "ninguna";
  if (num <= 12) return "Primera (1–12)";
  if (num <= 24) return "Segunda (13–24)";
  return "Tercera (25–36)";
}