// script.js

function calculateTimeDifference(start, end) {
    let months =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
    let tempDate = new Date(start);
    tempDate.setMonth(tempDate.getMonth() + months);

    if (tempDate > end) {
        months--;
        tempDate = new Date(start);
        tempDate.setMonth(tempDate.getMonth() + months);
    }

    let diffMs = end - tempDate;
    const msInHour = 1000 * 60 * 60;
    const msInDay = msInHour * 24;

    const days = Math.floor(diffMs / msInDay);
    diffMs -= days * msInDay;
    const hours = Math.floor(diffMs / msInHour);

    return { months, days, hours };
}

function updateTimer() {
    const now = new Date();
    const lastDate = new Date(CONFIG.LAST_CRIME_DATE);
    const lastLastDate = new Date(CONFIG.LAST_LAST_CRIME_DATE);

    if (now >= lastDate) {
        const currentDiff = calculateTimeDifference(lastDate, now);
        document.getElementById("months").textContent = currentDiff.months;
        document.getElementById("days").textContent = currentDiff.days;
        document.getElementById("hours").textContent = currentDiff.hours;

        const jokeContainer = document.getElementById("joke-container");
        if (currentDiff.months >= 3) {
            jokeContainer.classList.remove("hidden");
        } else {
            jokeContainer.classList.add("hidden");
        }
    }

    const previousIntervalMs = lastDate - lastLastDate;

    const targetDate = new Date(lastDate.getTime() + previousIntervalMs);

    const isNegative = now > targetDate;

    const soonerDiff = isNegative
        ? calculateTimeDifference(targetDate, now)
        : calculateTimeDifference(now, targetDate);

    const sign = isNegative ? "-" : "";

    document.getElementById("sooner-months").textContent =
        sign + soonerDiff.months;
    document.getElementById("sooner-days").textContent = sign + soonerDiff.days;
    document.getElementById("sooner-hours").textContent =
        sign + soonerDiff.hours;

    const soonerTimer = document.getElementById("sooner-timer");
    if (isNegative) {
        soonerTimer.classList.add("negative");
    } else {
        soonerTimer.classList.remove("negative");
    }
}

updateTimer();
setInterval(updateTimer, 60000);
