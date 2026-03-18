// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Te amo y mas", time: 5 },
  { text: "De lo que puedes imaginar", time: 8 },
  { text: "Te amo además", time: 12 },
  { text: "Como nunca nadie jamás lo hará", time: 16 },
  { text: "En esta canción", time: 18 },
  { text: "Va mi corazón", time: 22 },
  { text: "Amor mas que amor es el nuestro y te lo vengo a dar", time: 26 },
  { text: "Te miro y más", time: 32 },
  { text: "Y más y más te quiero mirar", time: 36 },
  { text: "Te amo y sabrás", time: 39 },
  { text: "Puro sentimiento y no hay nada mas", time: 42 },
  { text: "Y sueño llegar", time: 46 },
  { text: "A tu alma tocar", time: 49 },
  { text: "Amor más que amor es el nuestro y te lo vengo a dar", time: 53 },
  { text: "Ruego a dios tenerte a mi lado", time: 61 },
  { text: "Y entonces poderte abrazar", time: 67 },
  { text: "Si no estas aqui algo falta", time: 75 },
  { text: "Yo por ti pelearé hasta el final", time: 81 },
  { text: "Y sueño llegar", time: 101 },
  { text: "A tu alma tocar", time: 106 },
  { text: "Amor mas que amor es el nuestro y te lo vengo a dar", time: 110 },
  { text: "Te amo y mas", time: 116 },
  { text: "Te amo y sabras", time: 124 },
  { text: "Que nadie como yo te amará", time: 127 },
  { text: "Y en esta canción", time: 131 },
  { text: "Yo veo quien soy", time: 134 },
  { text: "Amor mas que amor es el mio y lo siento", time: 137 },
  { text: "Amor mas que amor es el tuyo y presiento", time: 143 },
  { text: "Amor mas que amor es el nuestro", time: 145 },
  { text: "Si tu me...", time: 147 },
  { text: "Lo das", time: 149 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);