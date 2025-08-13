const express = require('express');
const app = express();
const port = 3000;


app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Attendance System</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f0f4ff;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .container {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          width: 350px;
          text-align: center;
        }
        h1 {
          color: #0d47a1;
        }
        input {
          width: 90%;
          padding: 10px;
          margin: 8px 0;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .btn {
          width: 45%;
          padding: 10px;
          margin: 10px 5px;
          font-size: 16px;
          border: none;
          border-radius: 5px;
          color: white;
          cursor: pointer;
        }
        .present {
          background-color: #1976d2;
        }
        .absent {
          background-color: #ef5350;
        }
        .btn:hover {
          opacity: 0.9;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Attendance</h1>
        <form method="POST" action="/attendance">
          <input type="text" name="firstName" placeholder="First Name" required>
          <input type="text" name="lastName" placeholder="Last Name" required>
          <input type="text" name="section" placeholder="Section" required>
          <br>
          <button type="submit" name="status" value="Present" class="btn present">Present</button>
          <button type="submit" name="status" value="Absent" class="btn absent">Absent</button>
        </form>
      </div>
    </body>
    </html>
  `);
});


app.post('/attendance', (req, res) => {
  const { firstName, lastName, section, status } = req.body;
  console.log(`Attendance Recorded: ${firstName} ${lastName}, Section: ${section}, Status: ${status}`);
  res.send(`
    <h1 style="color:blue; text-align:center;">Attendance Recorded</h1>
    <p style="text-align:center;">${firstName} ${lastName} (${section}) - ${status}</p>
    <p style="text-align:center;"><a href="/">Go Back</a></p>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});