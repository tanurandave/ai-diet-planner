const express = require('express');
const router = express.Router();
const openai = require('../config/openai');

// Example endpoint for diet recommendations
router.post('/generate-diet', async (req, res) => {
    try {
        const { userPreferences } = req.body;
        
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful AI diet planner assistant."
                },
                {
                    role: "user",
                    content: `Generate a diet plan based on these preferences: ${JSON.stringify(userPreferences)}`
                }
            ],
        });

        res.json({ 
            success: true, 
            diet: completion.choices[0].message.content 
        });
    } catch (error) {
        console.error('OpenAI API Error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to generate diet plan' 
        });
    }
});

module.exports = router; 