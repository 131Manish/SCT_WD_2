let time = 0;
let timer;

function format(ms) {
  let s = Math.floor(ms / 1000);
  let m = Math.floor(s / 60);
  s %= 60;
  return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(ms%1000).padStart(3,"0")}`;
}

function start() {
  if (!timer) {
    timer = setInterval(() => {
      time += 10;
      display.innerText = format(time);
    }, 10);
  }
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  pause();
  time = 0;
  display.innerText = "00:00:00";
  laps.innerHTML = "";
}

function lap() {
  const li = document.createElement("li");
  li.innerText = format(time);
  laps.appendChild(li);
}
