var timerText = document.querySelector(".box h2");
var timerText = document.querySelector(".box h2");
var btnAction = document.querySelector(".box button");

var timerObj = null;
var totalSeconds = 0;

btnAction.addEventListener("click", () => {
    if (btnAction.textContent === "START") {
        // Start the timer
        timerObj = setInterval(() => {
            totalSeconds += 1;
            let min = Math.floor(totalSeconds / 60);
            let sec = totalSeconds % 60;

            min = min < 10 ? "0" + min : min;
            sec = sec < 10 ? "0" + sec : sec;

            timerText.textContent = min + ":" + sec;
        }, 1000);
        btnAction.textContent = "STOP";
    } else {
        // Stop the timer (without resetting)
        clearInterval(timerObj);
        timerObj = null;
        btnAction.textContent = "START";
        totalSeconds = 0;
        timerText.textContent = "00:00";
    }
});