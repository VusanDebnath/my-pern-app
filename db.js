const { Pool } = require("pg");

// আপনার PostgreSQL-এর তথ্য এখানে দিন
const pool = new Pool({
  user: "postgres", // ডিফল্ট ইউজার সাধারণত postgres হয়
  host: "localhost",
  database: "school_db", // যে ডেটাবেসটি আপনি আগে তৈরি করেছেন
  password: "78945", // ইনস্টল করার সময় যে পাসওয়ার্ড দিয়েছিলেন
  port: 5432,
});

module.exports = pool;
