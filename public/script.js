document.getElementById('converter-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const timeInput = document.getElementById('datetime').value;
    const direction = document.getElementById('direction').value;
    const resultBox = document.getElementById('result-box');
    const errorBox = document.getElementById('error-box');

    // Reset UI
    resultBox.classList.add('hidden');
    errorBox.classList.add('hidden');

    try {
        const response = await fetch('/api/convert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ time: timeInput, direction })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Something went wrong');
        }

        // Populate results
        document.getElementById('original-time').textContent = data.original;
        document.getElementById('converted-time').textContent = data.converted;
        
        resultBox.classList.remove('hidden');

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove('hidden');
    }
});