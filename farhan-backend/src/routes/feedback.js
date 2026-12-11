const express = require('express');
const { db } = require('../config/firebase.js');

const router = express.Router();

const ALLOWED_TYPES = new Set([
    'intent_feedback',
    'cnn_feedback',
    'recommendation_click',
]);

router.post('/', async (req, res) => {
    const {
        type,
        viewerRole,
        query,
        predictedIntent,
        helpful,
        correctedLabel,
        confidence,
        metadata,
    } = req.body || {};

    if (!type || !ALLOWED_TYPES.has(type)) {
        return res.status(400).json({ error: 'Invalid feedback type' });
    }

    try {
        await db.collection('ml_feedback').add({
            type,
            viewerRole: typeof viewerRole === 'string' ? viewerRole.slice(0, 40) : 'unknown',
            query: typeof query === 'string' ? query.slice(0, 300) : '',
            predictedIntent: typeof predictedIntent === 'string' ? predictedIntent.slice(0, 60) : '',
            helpful: typeof helpful === 'boolean' ? helpful : null,
            correctedLabel: correctedLabel !== undefined && correctedLabel !== null
                ? String(correctedLabel).slice(0, 60)
                : null,
            confidence: typeof confidence === 'number' ? confidence : null,
            metadata: metadata && typeof metadata === 'object' ? metadata : {},
            timestamp: new Date(),
        });

        res.status(200).json({ message: 'Feedback recorded successfully!' });
    } catch (error) {
        console.error('Error saving ML feedback:', error);
        res.status(500).json({ error: 'Failed to record feedback' });
    }
});

module.exports = router;
