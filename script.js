function updateClock() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    
    // AM/PM check
    let ampm = hours >= 12 ? 'pm' : 'am';
    
    // 12-hour format conversion
    hours = hours % 12;
    hours = hours ? hours : 12; // if 0 then 12

    let day = now.toLocaleDateString('en-US', { weekday: 'long' });
    let date = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    document.getElementById('clock').innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
    document.getElementById('date').innerText = `${day}, ${date}`;
}

setInterval(updateClock, 1000);
updateClock();

const toggleBtn = document.getElementById('toggleMode');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});
