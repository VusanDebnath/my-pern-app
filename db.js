const { Pool } = require("pg");
require("dotenv").config(); // এটি পাসওয়ার্ড খুঁজে নিতে সাহায্য করবে

const pool = new Pool({
  user: process.env.DB_USER, // .env থেকে ইউজারনেম নিচ্ছে
  host: "localhost",
  database: "school_db",
  password: process.env.DB_PASSWORD, // .env থেকে পাসওয়ার্ড নিচ্ছে
  port: 5432,
});

module.exports = pool;
