// index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();
const PORT = 5000;
const uri = process.env.MONGO_URI
// Middleware
app.use(cors());
app.use(express.json()); // To handle JSON body in POST requests

// MongoDB connection
mongoose.connect(uri, {
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Schema and Model
const internSchema = new mongoose.Schema({
  name: String,
  referralCode: String,
  totalRaised: Number,
}, { collection: 'interns' });

const Intern = mongoose.model('Intern', internSchema);

// Route: Get single intern by referralCode
app.get('/api/intern/:referralCode', async (req, res) => {
  try {
    const intern = await Intern.findOne({ referralCode: req.params.referralCode });
    if (!intern) {
      return res.status(404).json({ message: "Intern not found" });
    }
    res.json(intern);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Route: Get all interns (Leaderboard)
app.get('/api/leaderboard', async (req, res) => {
  try {
    const interns = await Intern.find().sort({ totalRaised: -1 }); // Descending order
    res.json(interns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Optional: Add a new intern (for testing)
app.post('/api/intern', async (req, res) => {
  const { name, referralCode, totalRaised } = req.body;
  const intern = new Intern({ name, referralCode, totalRaised });
  try {
    const savedIntern = await intern.save();
    res.status(201).json(savedIntern);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/intern/:referralCode', async (req, res)=>{
    const { referralCode } = req.params;
    try{
        const intern = await Intern.findOne({ referralCode });
        if(!intern){
            return res.status(404).json({ message: "Intern not found" });
        } 
        res.json(intern);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
})

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
