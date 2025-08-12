import mongoose from 'mongoose';

const uploadSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String },
  originalName: { type: String },
  data: { type: Array }, // parsed rows
}, { timestamps: true });

export default mongoose.model('Upload', uploadSchema);
