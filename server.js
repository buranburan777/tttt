import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
    const question = req.body.question || "Привет";

    const answer = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "user", content: question }
        ]
    });

    res.json({ reply: answer.choices[0].message.content });
});

app.listen(3000, () => console.log("SERVER ONLINE"));
