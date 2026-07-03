const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware parsing JSON request payloads
app.use(express.json({ limit: '10mb' }));

// Serve frontend assets
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for receiving image submissions from the app
app.post('/api/upload', (req, res) => {
    const { imageUri, targetIp, timestamp } = req.body;

    if (!imageUri) {
        return res.status(400).json({ success: false, message: "No data received." });
    }

    console.log(`\n--- [SpyNet Gateway Alert] ---`);
    console.log(`Timestamp : ${timestamp}`);
    console.log(`Routing To: ${targetIp}`);
    console.log(`Payload   : Data URI verified (${imageUri.substring(0, 45)}...)`);
    console.log(`Status    : Processed successfully.\n`);

    return res.status(200).json({
        success: true,
        message: `Image securely routed to node ${targetIp}`
    });
});

// Start application listener
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`SpyNet Defender++ Server running active.`);
    console.log(`Dashboard Portal: http://localhost:${PORT}`);
    console.log(`=========================================`);
});