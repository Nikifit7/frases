const frases = [
  ["Olá, como você está?", "Hello, how are you?"],
  ["Estou bem, obrigado.", "I’m fine, thank you."],
  ["Qual é o seu nome?", "What’s your name?"],
  ["Meu nome é Maria.", "My name is Maria."],
  ["Muito prazer em conhecê-lo.", "Nice to meet you."],
  ["De onde você é?", "Where are you from?"],
  ["Eu sou do Brasil.", "I am from Brazil."],
  ["Você fala inglês?", "Do you speak English?"],
  ["Só um pouco.", "Just a little."],
  ["Quantos anos você tem?", "How old are you?"],
];

const log = document.getElementById("log");

function speak(text) {
  console.log("Falando:", text);
  log.innerHTML += `Falando: ${text}<br>`;

  if (typeof responsiveVoice !== "undefined") {
    console.log("Usando ResponsiveVoice");
    log.innerHTML += "Usando ResponsiveVoice<br>";
    responsiveVoice.speak(text, "US English Female");
  } else if ("speechSynthesis" in window) {
    console.log("Usando speechSynthesis do navegador");
    log.innerHTML += "Usando speechSynthesis do navegador<br>";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  } else {
    console.log("Nenhum motor de voz disponível");
    log.innerHTML += "Nenhum motor de voz disponível<br>";
    alert("❌ Nenhum motor de voz disponível no seu navegador.");
  }
}

const lista = document.getElementById("lista");

frases.forEach(([pt, en]) => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<div class="pt">${pt}</div><div class="en">${en}</div>`;
  console.log("Card criado:", pt, en);
  log.innerHTML += `Card criado: ${pt} → ${en}<br>`;

  div.onclick = () => {
    console.log("Clicou na frase:", en);
    log.innerHTML += `Clicou na frase: ${en}<br>`;
    speak(en);

    div.style.boxShadow = "0 0 25px rgba(0, 200, 255, 0.8)";
    div.style.transform = "scale(1.1)";
    setTimeout(() => {
      div.style.transform = "scale(1)";
      div.style.boxShadow = "";
    }, 400);
  };

  lista.appendChild(div);
});