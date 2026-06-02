document.addEventListener('DOMContentLoaded', () => {
    const timestampElement = document.getElementById('timestamp');

    function updateTimestamp() {
        const now = new Date();
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true // Use 12-hour format with AM/PM
        };
        timestampElement.textContent = now.toLocaleDateString('en-US', options);
    }

    // Update immediately on load
    updateTimestamp();

    // Update every second
    setInterval(updateTimestamp, 1000);
});