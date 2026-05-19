
let xp = 0;
let level = 1;

function calculateCalories() {
  const weight = parseFloat(document.getElementById('weight').value);
  const activity = parseFloat(document.getElementById('activity').value);
  const minutes = parseFloat(document.getElementById('minutes').value);

  if (!weight || !minutes) {
    document.getElementById('result').innerText = "Įvesk viską!";
    return;
  }

  const calories = ((activity * 3.5 * weight) / 200) * minutes;

  document.getElementById('result').innerText =
    `Sudeginai apie ${Math.round(calories)} kcal 🔥`;
}

function train() {
  xp += 25;

  if (xp >= level * 100) {
    level++;
  }

  document.getElementById('xp').innerText = xp;
  document.getElementById('level').innerText = level;
}

function motivate() {
  const quotes = [
    "Tu stipresnis nei vakar 💪",
    "Kiekviena treniruotė daro tave geresniu 🔥",
    "Nepraleisk savo tikslo 🏆",
    "Čempionai nepasiduoda 👑",
    "Sportas = super galia ⚡"
  ];

  const random = Math.floor(Math.random() * quotes.length);

  document.getElementById('coach').innerText = quotes[random];
}
