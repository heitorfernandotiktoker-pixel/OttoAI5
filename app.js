const KEY = "otto-ai-chat-v1";
const messagesEl = document.getElementById("messages");
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const clearButton = document.getElementById("clear-chat");

function loadMessages(){
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
let history = loadMessages();

function addMessage(role, text, save=true){
  const article = document.createElement("article");
  article.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "otto" ? "O" : "H";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const name = document.createElement("b");
  name.textContent = role === "otto" ? "Otto" : "Você";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  if (role === "otto" && "speechSynthesis" in window) {

  const fala = new SpeechSynthesisUtterance(text);

  fala.lang = "pt-BR";

  fala.rate = 1.08;

  fala.pitch = 1.15;

  speechSynthesis.speak(fala);

}
  bubble.append(name, paragraph);
  article.append(avatar, bubble);
  messagesEl.append(article);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  if(save){
    history.push({role, text});
    localStorage.setItem(KEY, JSON.stringify(history.slice(-100)));
  }
}
function replyFor(text){
  const t = text.toLowerCase();
  if(/^(oi|olá|ola|e aí|eai|fala)/.test(t)) return "Opa! 😎 Tô na área! Como tá sendo seu dia?";
  if(t.includes("minecraft")) return "Minecraft na área! ⛏️ Podemos pensar em construções, sobrevivência e ideias para sua próxima aventura.";
  if(t.includes("roblox")) return "Bora falar de Roblox! 🎮 Qual experiência você está curtindo?";
  if(t.includes("free fire") || t.includes("ff")) return "Partiu Free Fire! 🔥 Posso conversar sobre estratégias e treinos. Lembre que ainda sou a versão inicial.";
  if(t.includes("quem é você") || t.includes("quem é voce")) return "Eu sou o Otto AI, seu companheiro digital em construção! Esta versão ainda usa respostas simples, não um modelo de linguagem completo.";
  if(t.includes("memória") || t.includes("memoria")) return "Nesta versão, o histórico fica salvo no armazenamento local do navegador. Você pode apagar usando o botão Limpar.";
  if(t.includes("offline") || t.includes("internet")) return "A interface pode abrir depois de instalada e armazenada em cache. O motor de IA local ainda não foi integrado; esse é um próximo desafio técnico.";
  return "Entendi! 💙 Ainda estou na versão 0.1 e não tenho um modelo de IA completo. Mas sua mensagem fica guardada neste iPhone. Vamos evoluir juntos!";
}
function renderHistory(){
  history.forEach(m => addMessage(m.role, m.text, false));
}
renderHistory();
if(history.length) document.getElementById("save-status").textContent = `${history.length} mensagens salvas neste iPhone`;

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  addMessage("user", text);
  input.value = "";
  window.setTimeout(() => addMessage("otto", replyFor(text)), 250);
  document.getElementById("save-status").textContent = "Memória neste iPhone";
});
clearButton.addEventListener("click", () => {
  if(!confirm("Apagar o histórico salvo neste iPhone?")) return;
  history = [];
  localStorage.removeItem(KEY);
  messagesEl.replaceChildren();
  addMessage("otto", "Histórico limpo! Podemos começar uma nova conversa. 💙");
  history = [];
  localStorage.removeItem(KEY);
  document.getElementById("save-status").textContent = "Memória limpa";
});
if("serviceWorker" in navigator){
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
