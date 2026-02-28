const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");
const respuesta = document.getElementById("respuesta");

let tamaño = 18;

botonNo.addEventListener("mouseover", () => {
  botonNo.style.position = "absolute";
  botonNo.style.top = Math.random() * window.innerHeight + "px";
  botonNo.style.left = Math.random() * window.innerWidth + "px";

  // Cada vez que intenta tocar "No", el botón "Sí" crece
  tamaño += 5;
  botonSi.style.fontSize = tamaño + "px";
});

botonSi.addEventListener("click", () => {
  respuesta.innerHTML = "🥰 ¡Sabía que dirías que sí! Prepárate para la mejor cita 🌹✨";
  lanzarCorazones();
});

function lanzarCorazones() {
  for (let i = 0; i < 40; i++) {
    let corazon = document.createElement("div");
    corazon.innerHTML = "💖";
    corazon.style.position = "absolute";
    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.top = window.innerHeight + "px";
    corazon.style.fontSize = "24px";
    corazon.style.animation = "subir 3s linear forwards";
    document.body.appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 3000);
  }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes subir {
  to {
    transform: translateY(-100vh);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);