const mysql = require("mysql2");

let connectMySQL = () => {
  const conn = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASS,
    database: process.env.MYSQL_DB
  });

  conn.connect((err) => {
    if (err) console.log(" MySQL connection failed", err);
    else console.log(" MySQL connected");
  });

  return conn;
};

module.exports = connectMySQL;
