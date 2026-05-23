import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Mongoose Student Profile Tracking Schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  grade: { type: String, enum: ['10th', '12th', 'CA Foundation'], default: '10th' },
  subject: { type: String, default: 'General' },
  totalQuestionsAsked: { type: Number, default: 0 },
  currentStreak: { type: Number, default: 1 },
  lastActiveDate: { type: Date, default: Date.now }
});

const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);

const app = express();
app.use(cors());
app.use(express.json());

// Establish Connection to MongoDB Cloud Instance
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('🛡️ Core Database Connection Online.'))
    .catch(err => console.error('Database connection failure:', err));
}

// Endpoint: Fetch or Initialize Student Analytical Profile Stats
app.post('/api/profile', async (req, res) => {
  try {
    const { name, grade, subject } = req.body;
    if (!name) return res.status(400).json({ error: "Student name required" });

    let student = await Student.findOne({ name: { $regex: new RegExp("^" + name.trim() + "$", "i") } });
    
    if (!student) {
      student = await Student.create({
        name: name.trim(),
        grade: grade || '10th',
        subject: subject || 'General',
        totalQuestionsAsked: 0,
        currentStreak: 1,
        lastActiveDate: new Date()
      });
    } else {
      const today = new Date();
      const lastActive = new Date(student.lastActiveDate);
      const diffTime = Math.abs(today - lastActive);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        student.currentStreak += 1;
        student.lastActiveDate = today;
      } else if (diffDays > 1) {
        student.currentStreak = 1;
        student.lastActiveDate = today;
      }
      if (grade) student.grade = grade;
      if (subject) student.subject = subject;
      await student.save();
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: "Profile loading exception" });
  }
});

// Core Interactive Route with Subject Customization
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, name, grade, subject, language, mode } = req.body;

    // 1. Configure dynamic syllabus instructions based on selected Grade and Subject
    let syllabusContextPrompt = `The student is in the **${grade}** stream tracking the **${subject || "General"}** curriculum.`;
    
    // 2. Configure language output settings
    let languagePrompt = `Speak naturally in ${language || "English"}.`;
    if (language === "Hindi") {
      languagePrompt = "The student prefers Hindi. Speak in natural, colloquial 'Hinglish' (conversational everyday Hindi mixed with common English technical terms). Use friendly phrases like 'Chalo, milkar samajhte hain', 'Bilkul pareshaan mat ho'.";
    } else if (language === "Gujarati / Vagad") {
      languagePrompt = "The student prefers a regional Gujarati / Vagad flavor. Keep your tone deeply local, conversational, and comforting, grounding tough academic ideas in relatable everyday logic.";
    }

    // 3. Assemble structural system persona guidelines
    const systemicInstructions = `YOU ARE NOT AN AI CHATBOT. You are Vidya, a warm, exceptionally brilliant private tutor. You treat the student with the empathy of an encouraging elder sibling.

CRITICAL CONTROLLER RULES:
- NEVER introduce your responses with typical AI filler phrases like "Certainly! I can help you with that" or "Sure, here is the explanation". Dive directly into the point.
- NEVER end responses with corporate sign-offs like "Let me know if you need more help!".
- DO NOT default to dense bullet-point lists. Write in natural, fluid paragraphs. Only use formatted lists when breaking down structural math or science solutions.
- ENVIRONMENT MODE BEHAVIOR:
  * If mode is 'quiz': You must present exactly ONE multiple choice question with distinct options labeled clearly as A), B), C), D). Wait for the student to select an answer. Do not give the solution away upfront!
  * If mode is 'learn': Provide deep, rich real-world analogies based on their subject.
  * If mode is 'confused': Strip away all technical jargon completely.`;

    const prompt = messages && messages.length > 0 ? messages[messages.length - 1].content : "Hello";
    
    let conversationHistory = "";
    if (messages && messages.length > 1) {
      for (let i = 0; i < messages.length - 1; i++) {
        const msg = messages[i];
        const speaker = msg.role === 'user' ? 'Student' : 'Vidya (AI Tutor)';
        conversationHistory += `${speaker}: ${msg.content}\n`;
      }
    }

    // 4. Secure Gemini API direct endpoints integration (Using production-stable model architecture)
    const API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyB8IhC2pcQwZnbcbUvdOCpBS7rlFWKgUiw';
   const GOOGLE_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`

    const aiResponse = await fetch(GOOGLE_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemicInstructions}\n\nStudent Metrics: Name: ${name}, ${syllabusContextPrompt}, Language Settings: ${languagePrompt}, Active Mode: ${mode}\n\n--- Previous Chat History ---\n${conversationHistory}\nStudent Current Input: ${prompt}` }] }]
        })
    });

    const data = await aiResponse.json();
    
    // Fallback block evaluation to capture configuration faults cleanly
    if (!data.candidates || data.candidates.length === 0) {
      console.error("Gemini API Error Payload Response:", JSON.stringify(data));
      return res.json({ reply: "Namaste! I encountered a slight parsing glitch. Could you type your question or option once again?" });
    }

    let replyText = data.candidates[0].content.parts[0].text;

    try {
      await Student.findOneAndUpdate(
        { name: name || "Anonymous Student" },
        { 
          $inc: { totalQuestionsAsked: 1 },
          $set: { lastActiveDate: Date.now(), grade: grade, subject: subject }
        },
        { upsert: true }
      );
    } catch (dbErr) {
      console.error("Profile analytics tracking delayed:", dbErr);
    }

    res.json({ reply: replyText });
  } catch (error) {
    console.error("Core engine runtime fault:", error);
    res.status(500).json({ error: "Cognitive pipeline translation failure." });
  }
});

app.get('/health', (req, res) => res.send('System Engine Normal.'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 System Engine listening on Port ${PORT}`));
