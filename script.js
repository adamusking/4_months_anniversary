// ====== EDIT THIS PART ======
const CONFIG = {
  herName: "my love",
  yourName: "Your Gege",
  dateText: "3 December 2026",
  letter: [
    "My dearest love,",
    "Four months. It feels like a whole lifetime and also like the very first day, because my heart still blushes when I see your name light up my screen.",
    "Your smile makes my day better. But it does more than that. It heals a part of me I did not even know was broken. Somewhere between our first message and now, you quietly mended something inside me, and you never asked for anything in return. I do not think you even know how much you have given me.",
    "To me you look like a princess. Not because of a crown or a dress, but because of the way you light up every place you walk into, even when I can only see you through a screen. I look at your face and I forget the miles, I forget everything except how lucky I am.",
    "I miss you in the smallest ways. The sound of your laugh filling a room. The way your hand would fit in mine like it was always meant to. Falling asleep beside you, and waking to your sleepy. Distance has taught me that love is not only the big moments, it is the thousand tiny things I would give anything to have back, even for one ordinary morning with you.",
    "There are nights when I look at the clock and think of where you are, what you are doing, whether you are already dreaming. I picture your face in the quiet and wish I could close the gap, just for a moment. Then my phone lights up with your name, and the whole distance feels small again.",
    "I will not pretend the hard days are not real. The missed calls, the evenings when a screen is not enough. They hurt. But every time they do, I remember that missing you only means I have something worth missing. You are the best thing that has ever happened to me.",
    "So here is my promise. I will keep showing up, on good days and tired days. I will be patient, honest and gentle with your heart, because it is the most precious thing I have ever been trusted with. I will tell you I love you often, and I will keep counting down to the day I get to hold you.",
    "One day, we will not have to say goodbye at the end of the night. One day, I will wake up and you will be right there, and we will laugh about all these months of waiting. Until then, I will love you across every mile, with everything I have.",
    "Happy four months, my princess. Thank you for being my home, even from far away.",
  ],
  closing: "Forever yours,",
  ps: "P.S. Close your eyes for a second. That is me, thinking of you."
};
// ============================

const $ = (id) => document.getElementById(id);
$("to").textContent = `For ${CONFIG.herName}`;

// ----- Envelope -> letter -----
$("envelope").addEventListener("click", () => {
  const env = $("envelope");
  if (env.classList.contains("open")) return;
  env.classList.add("open");

  const paper = $("paper");
  const add = (cls, text) => {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    paper.appendChild(p);
  };
  add("date", CONFIG.dateText);
  CONFIG.letter.forEach((t) => add("", t));
  add("sign", CONFIG.closing);
  add("sign", CONFIG.yourName);
  if (CONFIG.ps) add("ps", CONFIG.ps);

  setTimeout(() => $("stage").classList.add("gone"), 900);
  setTimeout(() => {
    $("stage").style.display = "none";
    paper.hidden = false;
    window.scrollTo({ top: 0 });
  }, 1600);
});

// ----- Flowers -----
const COLORS = [
  ["#ff8fa3", "#ffd98a"],
  ["#ffd98a", "#d9737f"],
  ["#e9e4ff", "#ffd98a"],
  ["#ffb48a", "#fff0b8"],
  ["#c9a6ff", "#ffd98a"],
];
const NS = "http://www.w3.org/2000/svg";

function flower(x, height, delay, [petal, centre]) {
  const wrap = document.createElement("div");
  wrap.className = "flower";
  wrap.style.left = x + "%";
  wrap.style.setProperty("--d", delay + "s");

  const lean = (Math.random() * 18 - 9).toFixed(1);
  const petals = 8;
  let petalMarkup = "";
  for (let i = 0; i < petals; i++) {
    petalMarkup += `<ellipse cx="40" cy="34" rx="8" ry="16" fill="${petal}" opacity=".95" transform="rotate(${(360 / petals) * i} 40 50)"/>`;
  }

  wrap.innerHTML = `
    <svg width="${height * 0.31}" height="${height}" viewBox="0 0 80 260">
      <g class="sway"><g class="stem-g">
        <path d="M40 260 C ${36 + Number(lean)} 200, ${46 - Number(lean)} 120, 40 56" stroke="#4f9a66" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M40 200 q-30 -8 -30 -34 q28 2 30 34z" fill="#5fae78"/>
        <path d="M41 150 q30 -8 30 -34 q-28 2 -30 34z" fill="#4f9a66"/>
      </g>
      <g class="head-g">
        ${petalMarkup}
        <circle cx="40" cy="50" r="9" fill="${centre}"/>
      </g></g>
    </svg>`;
  return wrap;
}

const garden = $("garden");
const count = Math.max(9, Math.round(window.innerWidth / 70));
for (let i = 0; i < count; i++) {
  const x = ((i + 0.5) / count) * 100 + (Math.random() * 4 - 2);
  const h = 150 + Math.random() * 170;
  garden.appendChild(flower(x, h, Math.random() * 2.5, COLORS[i % COLORS.length]));
}