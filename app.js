// default text from HTML
var defaultTextHours = document.getElementById("hours").innerText;
var defaultTextMinutes = document.getElementById("minutes").innerText;
var defaultTextSecs = document.getElementById("seconds").innerText;

var hoursSpan = document.getElementById("hours");
var minutesSpan = document.getElementById("minutes");
var secsSpan = document.getElementById("seconds");
var startBtn = document.getElementById("startBtn");
var stopBtn = document.getElementById("stopBtn");
var resetBtn = document.getElementById("resetBtn");

var hours = 0;
var minutes = 0;
var secs = 0;
var starterId;

const timeFunc = () => {
    secs++;
    if (secs === 60) {
        secs = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    // format with leading zero
    let displayHours = hours < 10 ? "0" + hours : hours;
    let displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    let displaySecs = secs < 10 ? "0" + secs : secs;

    hoursSpan.innerText = `${displayHours}:`;
    minutesSpan.innerText = `${displayMinutes}:`;
    secsSpan.innerText = displaySecs;
};

// start
startBtn.addEventListener("click", () => {
    var speedInput = document.getElementById("speedInput");
    var speed = speedInput.value; 
    clearInterval(starterId);
    starterId = setInterval(timeFunc, speed);
});

// stop
stopBtn.addEventListener("click", () => {
    clearInterval(starterId);
});

// reset
resetBtn.addEventListener("click", () => {
    clearInterval(starterId);
    hours = 0;
    minutes = 0;
    secs = 0;
    hoursSpan.innerText = defaultTextHours;
    minutesSpan.innerText = defaultTextMinutes;
    secsSpan.innerText = defaultTextSecs;
});
