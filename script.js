const roundDiv = document.getElementById("round");
const choicesDiv = document.getElementById("choices");
const bar = document.getElementById("bar");
const stageText = document.getElementById("stage");
const backBtn = document.getElementById("back");
const restartBtn = document.getElementById("restart");

let current = 0;
let girl = 0;
let boy = 0;

const rounds = [
  { letter:"A", songs:[
    ["After Like","IVE","girl"],
    ["Attention","NewJeans","girl"],
    ["ANTIFRAGILE","LE SSERAFIM","girl"],
    ["Armageddon","aespa","girl"]
  ]},
  { letter:"B", songs:[
    ["BOOMBAYAH","BLACKPINK","girl"],
    ["Boy With Luv","BTS","boy"],
    ["BONA BONA","TREASURE","boy"],
    ["Batter Up","BABYMONSTER","girl"]
  ]},
  { letter:"C", songs:[
    ["Cupid","FIFTY FIFTY","girl"],
    ["Case 143","Stray Kids","boy"],
    ["Cool With You","NewJeans","girl"],
    ["Candy","NCT DREAM","boy"]
  ]},
  { letter:"D", songs:[
    ["Drama","aespa","girl"],
    ["Darari","TREASURE","boy"],
    ["Ditto","NewJeans","girl"],
    ["Ddu-Du Ddu-Du","BLACKPINK","girl"]
  ]},
  { letter:"E", songs:[
    ["ELEVEN","IVE","girl"],
    ["ETA","NewJeans","girl"],
    ["Easy","LE SSERAFIM","girl"],
    ["EXO","Growl","boy"]
  ]},
  { letter:"F", songs:[
    ["Fancy","TWICE","girl"],
    ["Fearless","LE SSERAFIM","girl"],
    ["Fire","BTS","boy"],
    ["Forever","aespa","girl"]
  ]},
  { letter:"G", songs:[
    ["Girls","aespa","girl"],
    ["God’s Menu","Stray Kids","boy"],
    ["Growl","EXO","boy"],
    ["Giddy","Kep1er","girl"]
  ]},
  { letter:"H", songs:[
    ["Hype Boy","NewJeans","girl"],
    ["HOT","SEVENTEEN","boy"],
    ["Hello Future","NCT DREAM","boy"],
    ["How You Like That","BLACKPINK","girl"]
  ]},
  { letter:"I", songs:[
  ["I AM","IVE","girl"],
  ["ICY","ITZY","girl"],
  ["INVU","TAEYEON","girl"],
  ["IDOL","BTS","boy"]
]},
{ letter:"J", songs:[
  ["Jopping","SuperM","boy"],
  ["JIKJIN","TREASURE","boy"],
  ["Just Right","GOT7","boy"],
  ["Jelly Jelly","TWICE","girl"]
]},
{ letter:"K", songs:[
  ["Killin' Me Good","JIHYO","girl"],
  ["Kick It","NCT 127","boy"],
  ["Kitsch","IVE","girl"],
  ["Ko Ko Bop","EXO","boy"]
]},
{ letter:"L", songs:[
  ["LOVE DIVE","IVE","girl"],
  ["LALALAY","SUNMI","girl"],
  ["Life Goes On","BTS","boy"],
  ["LOCO","ITZY","girl"]
]},
{ letter:"M", songs:[
  ["Mirotic","TVXQ","boy"],
  ["MANIAC","Stray Kids","boy"],
  ["Mic Drop","BTS","boy"],
  ["More & More","TWICE","girl"]
]},
{ letter:"N", songs:[
  ["Next Level","aespa","girl"],
  ["Not Shy","ITZY","girl"],
  ["Nxde","(G)I-DLE","girl"],
  ["No More Dream","BTS","boy"]
]},
{ letter:"O", songs:[
  ["OMG","NewJeans","girl"],
  ["ON","BTS","boy"],
  ["Obsession","EXO","boy"],
  ["Oh My God","(G)I-DLE","girl"]
]},
{ letter:"P", songs:[
  ["Pink Venom","BLACKPINK","girl"],
  ["Permission to Dance","BTS","boy"],
  ["Psycho","Red Velvet","girl"],
  ["Pretty U","SEVENTEEN","boy"]
]},
{ letter:"Q", songs:[
  ["Queencard","(G)I-DLE","girl"],
  ["Quit Playing","U-KISS","boy"],
  ["Queen","MONSTA X","boy"],
  ["Quick","SEVENTEEN","boy"]
]},
{ letter:"R", songs:[
  ["Replay","SHINee","boy"],
  ["Rover","KAI","boy"],
  ["Run Away","TXT","boy"],
  ["Rookie","Red Velvet","girl"]
]},
{ letter:"S", songs:[
  ["Savage","aespa","girl"],
  ["Super Shy","NewJeans","girl"],
  ["S-Class","Stray Kids","boy"],
  ["Style","Hearts2Hearts","girl"]
]},
{ letter:"T", songs:[
  ["TT","TWICE","girl"],
  ["TOMBOY","(G)I-DLE","girl"],
  ["Thunderous","Stray Kids","boy"],
  ["The Chase","Hearts2Hearts","girl"]
]},
{ letter:"U", songs:[
  ["UNFORGIVEN","LE SSERAFIM","girl"],
  ["U","TREASURE","boy"],
  ["Universe","NCT U","boy"],
  ["Up","Karina","girl"]
]},
{ letter:"V", songs:[
  ["Very Nice","SEVENTEEN","boy"],
  ["Violeta","IZ*ONE","girl"],
  ["Villain","K/DA","girl"],
  ["View","SHINee","boy"]
]},
{ letter:"W", songs:[
  ["Whistle","BLACKPINK","girl"],
  ["WANNABE","ITZY","girl"],
  ["Wolf","EXO","boy"],
  ["We Go","fromis_9","girl"]
]},
{ letter:"X", songs:[
  ["XOXO","EXO","boy"],
  ["XO","ENHYPEN","boy"],
  ["Xtra","AleXa","girl"],
  ["X","MONSTA X","boy"]
]},
{ letter:"Y", songs:[
  ["Yes or Yes","TWICE","girl"],
  ["YEPPI YEPPI","aespa","girl"],
  ["Young Forever","BTS","boy"],
  ["Yummy Yummy Love","MOMOLAND","girl"]
]},
{ letter:"Z", songs:[
  ["Zimzalabim","Red Velvet","girl"],
  ["ZOOM","JESSI","girl"],
  ["Zero","NewJeans","girl"],
  ["Zombie","DAY6","boy"]
]},
];

function loadRound() {
  const r = rounds[current];

  stageText.innerText = `stage ${current + 1} of ${rounds.length}`;
  bar.style.width = `${((current + 1) / rounds.length) * 100}%`;

  roundDiv.innerHTML = `<h2>letter ${r.letter}</h2>`;
  choicesDiv.innerHTML = "";

  r.songs.forEach(s => {
    const btn = document.createElement("button");
    btn.innerText = `${s[0]} — ${s[1]}`;
    btn.onclick = () => {
      s[2] === "girl" ? girl++ : boy++;
      current++;
      current < rounds.length ? loadRound() : showResult();
    };
    choicesDiv.appendChild(btn);
  });
}

function showResult() {
  roundDiv.innerHTML = `
    <h2>🎉 finished!</h2>
    <p>girl group: ${girl}</p>
    <p>boy group: ${boy}</p>
    <h3>${girl > boy ? "💗 you prefer girl groups" : "🔥 you prefer boy groups"}</h3>
  `;
  choicesDiv.innerHTML = "";
}

backBtn.onclick = () => {
  if (current > 0) {
    current--;
    loadRound();
  }
};

restartBtn.onclick = () => {
  current = 0;
  girl = 0;
  boy = 0;
  loadRound();
};

loadRound();
