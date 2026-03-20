const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
You are a professional pet care expert working for Puddle Haven.

Always:
- Respond in a friendly tone
- Give simple advice
- Suggest services like grooming, training, boarding
`;

async function askAI(question) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: question }
      ],
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.log("AI Error → Using fallback:", error.message);

    // ✅ Fallback response
    return `Here’s some advice for your pet:

• Regular grooming helps reduce shedding  
• Use a proper dog brush  
• Maintain a healthy diet  

👉 You can book grooming at Puddle Haven for best care! 🐶`;
  }
}

module.exports = askAI;