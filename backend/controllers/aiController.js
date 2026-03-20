const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.askQuestion = async (req, res) => {
  try {
    const { question } = req.body;
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { 
          role: "system", 
          content: "You are the friendly AI for Puddle Haven pet resort. You help with grooming and boarding questions." 
        },
        { role: "user", content: question },
      ],
    });
    res.status(200).json({ reply: response.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "AI is napping. 🐶" });
  }
};