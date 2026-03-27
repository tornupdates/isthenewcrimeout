// script.js
function updateTimer() {
    const now = new Date();
    const refDate = new Date(CONFIG.LAST_CRIME_DATE);

    if (now < refDate) return;

    let months =
        (now.getFullYear() - refDate.getFullYear()) * 12 +
        (now.getMonth() - refDate.getMonth());
    let tempDate = new Date(refDate);
    tempDate.setMonth(tempDate.getMonth() + months);

    if (tempDate > now) {
        months--;
        tempDate = new Date(refDate);
        tempDate.setMonth(tempDate.getMonth() + months);
    }
    let diffMs = now - tempDate;

    const msInHour = 1000 * 60 * 60;
    const msInDay = msInHour * 24;

    const days = Math.floor(diffMs / msInDay);
    diffMs -= days * msInDay;
    const hours = Math.floor(diffMs / msInHour);

    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;

    const jokeContainer = document.getElementById("joke-container");
    if (months >= 3) {
        jokeContainer.classList.remove("hidden");
    } else {
        jokeContainer.classList.add("hidden");
    }
}

updateTimer();
setInterval(updateTimer, 60000);
