const express = require('express');
const { DateTime } = require('luxon');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON and serve static frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Conversion API Endpoint
app.post('/api/convert', (req, res) => {
    const { time, direction } = req.body;

    if (!time || !direction) {
        return res.status(400).json({ error: 'Time and direction are required.' });
    }

    let sourceZone, targetZone;

    // Determine timezones based on user selection
    // Note: America/New_York automatically handles EST and EDT (Daylight Saving)
    if (direction === 'EST_TO_IST') {
        sourceZone = 'America/New_York';
        targetZone = 'Asia/Kolkata';
    } else if (direction === 'IST_TO_EST') {
        sourceZone = 'Asia/Kolkata';
        targetZone = 'America/New_York';
    } else {
        return res.status(400).json({ error: 'Invalid conversion direction.' });
    }

    try {
        // Parse the incoming time assuming it is in the source timezone
        const sourceTime = DateTime.fromISO(time, { zone: sourceZone });
        
        if (!sourceTime.isValid) {
            return res.status(400).json({ error: 'Invalid date/time format.' });
        }

        // Convert to the target timezone
        const convertedTime = sourceTime.setZone(targetZone);

        // Send back formatted strings
        res.json({
            original: sourceTime.toFormat('ffff'),
            converted: convertedTime.toFormat('ffff')
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error during conversion.' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
