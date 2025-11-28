const startBtn = document.getElementById("startBtn");
const usernameInput = document.getElementById("username");
const startCard = document.getElementById("startCard");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const qIndex = document.getElementById("qIndex");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const summary = document.getElementById("summary");
const finalName = document.getElementById("finalName");
const categoryImage = document.getElementById("categoryImage");
const categorySound = document.getElementById("categorySound");

let current = 0;
let score = 0;
let userAnswers = [];
let username = "";

const questions = [
  { q: "Pergunta 1: Qual linguagem é usada para estruturar páginas web?", a: ["HTML", "CSS", "Python", "C++"], c: 0 },
  { q: "Pergunta 2: Qual comando exibe texto no console em JavaScript?", a: ["print()", "console.log()", "alert()", "echo()"], c: 1 },
  { q: "Pergunta 3: Qual dessas é uma linguagem de marcação?", a: ["Java", "HTML", "C#", "Python"], c: 1 },
  { q: "Pergunta 4: Qual símbolo é usado para comentários em CSS?", a: ["//", "#", "/* */", "<!-- -->"], c: 2 },
  { q: "Pergunta 5: Qual protocolo é usado para transferir páginas web?", a: ["FTP", "HTTP", "SMTP", "SSH"], c: 1 },
  { q: "Pergunta 6: O que significa SQL?", a: ["Structured Query Language", "System Query Link", "Standard Query List", "Simple Query Language"], c: 0 },
  { q: "Pergunta 7: Qual empresa criou o Python?", a: ["Apple", "Microsoft", "Google", "Nenhuma delas"], c: 3 },
  { q: "Pergunta 8: Qual extensão tem um arquivo JavaScript?", a: [".java", ".js", ".py", ".html"], c: 1 },
  { q: "Pergunta 9: O que o CSS controla?", a: ["Conteúdo", "Lógica", "Estilo", "Banco de Dados"], c: 2 },
  { q: "Pergunta 10: Qual tag define um link em HTML?", a: ["<link>", "<a>", "<href>", "<url>"], c: 1 },
  { q: "Pergunta 11: Qual função converte texto em número no JS?", a: ["Number()", "parse()", "int()", "float()"], c: 0 },
  { q: "Pergunta 12: O que é o DOM?", a: ["Banco de dados", "Modelo de Objeto de Documento", "Servidor", "Protocolo"], c: 1 },
  { q: "Pergunta 13: Qual empresa criou o JavaScript?", a: ["Oracle", "Netscape", "IBM", "Google"], c: 1 },
  { q: "Pergunta 14: Qual atributo define uma imagem em HTML?", a: ["src", "link", "href", "img"], c: 0 },
  { q: "Pergunta 15: O que significa API?", a: ["Application Programming Interface", "Applied Protocol Interaction", "Advanced Programming Index", "Access Program Interface"], c: 0 },
];

function renderQuestion() {
  const q = questions[current];
  qIndex.textContent = `${current + 1} / ${questions.length}`;
  questionText.textContent = q.q;
  answersContainer.innerHTML = "";

  q.a.forEach((alt, i) => {
    const btn = document.createElement("div");
    btn.textContent = alt;
    btn.className = "answer";
    btn.addEventListener("click", () => selectAnswer(i));
    if (userAnswers[current] === i) btn.classList.add("selected");
    answersContainer.appendChild(btn);
  });

  prevBtn.disabled = current === 0;
  nextBtn.disabled = userAnswers[current] === undefined;
}

function selectAnswer(i) {
  userAnswers[current] = i;
  document.querySelectorAll(".answer").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll(".answer")[i].classList.add("selected");
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  if (userAnswers[current] === questions[current].c) score++;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});

prevBtn.addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

startBtn.addEventListener("click", () => {
  username = usernameInput.value.trim();
  if (!username) return alert("Digite seu nome!");
  startCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  document.getElementById("userLabel").textContent = username;
  renderQuestion();
});

function showResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  finalName.textContent = username;

  let categoria = "";
  let img = "";
  let sound = "";

  if (score <= 3) { categoria = "Wheelchair Olympia"; img = "WELLCHAIR.avif";  }
  else if (score <= 6) { categoria = "Men's Physique Olympia"; img = "MENS PHYSUC.jpg";  }
  else if (score <= 9) { categoria = "212 Olympia"; img = "212.jpg";  }
  else if (score <= 12) { categoria = "Classic Physique Olympia"; img = "Classic Physique Olympia.jpg";  }
  else if (score <= 14) { categoria = "Open Bodybuilding"; img = "Open Bodybuilding.webp";  }
  else { categoria = "Mr. Olympia"; img = "Mr. Olympia.jpg"; }

  summary.innerHTML = `${username}, você acertou <strong>${score}</strong> de <strong>${questions.length}</strong>!<br>Categoria: <strong>${categoria}</strong>`;
  categoryImage.innerHTML = `<img src="${img}" alt="${categoria}">`;


  const ctx = document.getElementById("resultChart").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [score, questions.length - score],
        backgroundColor: ["#e50914", "#444"],
        borderWidth: 0
      }]
    }
  });
}

document.getElementById("restartBtn").addEventListener("click", () => {
  current = 0;
  score = 0;
  userAnswers = [];
  resultCard.classList.add("hidden");
  startCard.classList.remove("hidden");
});

