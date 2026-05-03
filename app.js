const express = require('express');
const mysql = require('mysql2');
const app = express();

const db = mysql.createConnection({
  host: 'database-1.cbq2iysoip7n.ap-south-1.rds.amazonaws.com',
  user: 'admin',
  password: 'Avii$1128',
  database: 'devopsdb'
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
    return;
  }
  console.log('Connected to DB');
});

app.get('/', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) {
      res.send('Error fetching data');
      return;
    }

    let html = "<h1>User List</h1><ul>";
    result.forEach(user => {
      html += `<li>${user.name} - ${user.email}</li>`;
    });
    html += "</ul>";

    res.send(html);
  });
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
