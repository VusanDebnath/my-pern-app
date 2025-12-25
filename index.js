const express = require("express");
const pool = require("./db"); // আমাদের তৈরি করা db.js ফাইলটি ইমপোর্ট করলাম

// অনলাইন সার্ভার পোর্ট দিলে সেটি নিবে, নাহলে ৫০০০ নিবে
const PORT = process.env.PORT || 5000; 

const cors = require('cors'); // বর্তমানে আপনার ব্যাকেন্ড চলছে ৫০০০ পোর্টে, আর রিঅ্যাক্ট সাধারণত চলে ৫১৭৩ বা ৩০০০ পোর্টে। নিরাপত্তার কারণে ব্রাউজার এক পোর্ট থেকে অন্য পোর্টে ডেটা নিতে বাধা দেয় (যাকে CORS error বলে)। এটি সমাধান করতে আমরা cors মডিউলটি ব্যবহার করব।

const app = express();
app.use(cors());              // app = express() এর নিচে এটি লিখে দিন 

app.use(express.json());

// ১. একটি API রুট যা সব স্টুডেন্টের তথ্য দেখাবে
app.get("/students", async (req, res) => {
  try {
    const allStudents = await pool.query("SELECT * FROM students");
    res.json(allStudents.rows); // ডেটাবেস থেকে পাওয়া তথ্য JSON আকারে পাঠাবে
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});


// ২. নতুন স্টুডেন্ট যোগ করার জন্য POST রুট
app.post('/students', async (req, res) => {
  try {
    // রিঅ্যাক্ট বডি থেকে নাম, বয়স এবং ডিপার্টমেন্ট নেওয়া
    const { name, age, department } = req.body; 

    // SQL কুয়েরি চালিয়ে ডেটাবেসে সেভ করা
    const newStudent = await pool.query(
      "INSERT INTO students (name, age, department) VALUES($1, $2, $3) RETURNING *",
      [name, age, department]
    );

    // সেভ হওয়া ডেটাটি রেসপন্স হিসেবে পাঠানো
    res.json(newStudent.rows[0]);
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }

  console.log(req.body); // কনসোলে রিকোয়েস্ট বডি দেখাবে
});


// ৩. স্টুডেন্ট ডিলিট করার রুট
app.delete('/students/:id', async (req, res) => {
  try {
    const { id } = req.params; // URL থেকে ID নেওয়া (যেমন: /students/5)
    await pool.query("DELETE FROM students WHERE id = $1", [id]);
    res.json("Student was deleted!");
  } catch (err) {
    console.error(err.message);
  }
});


// সার্ভার চালু করার জন্য
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
