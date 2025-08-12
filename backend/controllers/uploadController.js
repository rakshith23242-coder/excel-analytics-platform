import XLSX from 'xlsx';
import Upload from '../models/Upload.js';

export const handleUpload = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    // parse buffer
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheetNames = workbook.SheetNames;
    const firstSheet = workbook.Sheets[sheetNames[0]];
    const json = XLSX.utils.sheet_to_json(firstSheet, { defval: null });
    const saved = await Upload.create({
      user: req.user._id,
      filename: req.file.originalname,
      originalName: req.file.originalname,
      data: json
    });
    res.status(201).json({ message: 'File parsed', uploadId: saved._id, data: json });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getUploads = async (req, res) => {
  try {
    const uploads = await Upload.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(uploads);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
