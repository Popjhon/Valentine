/**
 * Valentine's Day Countdown Logic
 * Force-enabled for testing!
 */

const targetDate = new Date("February 14, 2026 00:00:00").getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // 1. Keep the visual countdown running
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the HTML elements
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    // 2. FORCE UNLOCK (Removed the 'if distance <= 0' check)
    const btn = document.getElementById("proceedBtn");
    if (btn) {
        btn.disabled = false;
    }

    // Still stop the timer if the date is actually reached
    if (distance <= 0) {
        clearInterval(timerInterval);
        document.getElementById("timer").innerHTML = "<h2>The wait is over! ❤️</h2>";
    }
};

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();