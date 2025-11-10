const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // put your MySQL password here
  database: "saveats", // your DB name
  port: 3306,
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL Connected!");
});

module.exports = db;
