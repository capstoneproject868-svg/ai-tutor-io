import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  grade: { type: String, enum: ['10th', '12th', 'CA Foundation'], default: '10th' },
  totalQuestionsAsked: { type: Number, default: 0 },
  currentStreak: { type: Number, default: 1 },
  lastActiveDate: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', studentSchema);
export default Student;
