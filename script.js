const hours = document.querySelector('.hours');
const minutes = document.querySelector('.minutes');
const seconds = document.querySelector('.seconds');
const startButton = document.querySelector('.start');
const stopButton = document.querySelector('.stop');
const resetButton = document.querySelector('.reset');

let hour = 0;
let minute = 0;
let second = 0;

let interval;

startButton.addEventListener('click', () => {
    interval = setInterval(() => {
        if (second < 59) {
            second += 1;
            seconds.innerHTML = second < 10 ? "0" + second : second;
        } else {
            second = 0;
            seconds.innerHTML = second < 10 ? " 0" + second : second;

            if (minute < 59) {
                minute += 1;
                minutes.innerHTML = minute < 10 ? "0" + minute + ':' : minute + ':';
            } else {
                minute = 0;
                minutes.innerHTML = "00:";
                hour += 1;
                hours.innerHTML = hour < 10 ? "0" + hour + ':' : hour + ':';
            }
        }
    }, 1000);
    startButton.style.pointerEvents = 'none';
});

stopButton.addEventListener('click', () => {
    clearInterval(interval);
    startButton.style.pointerEvents = 'auto';
});

resetButton.addEventListener('click', () => {
    location.reload();
});
