const express = require('express');
const multer = require('multer');

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

app.use(express.static('public'));

app.post('/upload-single', upload.single('singleFile'), (req, res) => {
  if (!req.file) return res.status(400).send('No file selected');
  res.json({ message: 'Single file uploaded', file: req.file });
});

app.post('/upload-multiple', upload.array('multipleFiles', 10), (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).send('No files selected');
  res.json({ message: 'Multiple files uploaded', count: req.files.length, files: req.files });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});