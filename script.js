document.addEventListener('DOMContentLoaded', () => {
    // Set the date we're counting down to: November 12, 2026 09:00:00
    const countDownDate = new Date("Nov 12, 2026 09:00:00").getTime();

    const daysEl = document.querySelector('.countdown-days');
    const hoursEl = document.querySelector('.countdown-hours');
    const minutesEl = document.querySelector('.countdown-minutes');
    const secondsEl = document.querySelector('.countdown-seconds');

    // Update the countdown every 1 second
    const x = setInterval(function() {

        // Get today's date and time
        const now = new Date().getTime();

        // Find the distance between now and the countdown date
        const distance = countDownDate - now;

        // If the count down is finished, display zeros and stop the timer
        if (distance < 0) {
            clearInterval(x);
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            return;
        }

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result with leading zeros if necessary
        daysEl.innerText = days < 10 ? "0" + days : days;
        hoursEl.innerText = hours < 10 ? "0" + hours : hours;
        minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;

    }, 1000);
});
