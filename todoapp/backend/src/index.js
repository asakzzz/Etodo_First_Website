require('dotenv').config();
const path = require('path')

const express = require("express");
const mysql = require('mysql2')
const app = express();
app.use(express.json())
const port = process.env.PORT;
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const authenticateJWT = require('./middleware/authmiddleware')
const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST || 'db',
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_ROOT_PASSWORD,
  database: process.env.MYSQL_DATABASE
})
console.log(process.env.MYSQL_HOST)
connection.connect((err) => {
  if (err) {
    console.error("MySQL ERROR:", err);
    return;
  }
  console.log("MySQL connected successfully");
});



app.use(cors({
  origin: 'http://localhost:8080',
  credentials: true
}));


////////////////////////////////////


const userRoute = require('./routes/user/user');
app.use('/user', authenticateJWT, userRoute);


const todosRoute = require('./routes/todos/todos');
app.use('/todos', authenticateJWT, todosRoute)




///////////////////////////////////
app.post('/register', async (req, res, next) => {
  const user = {
    firstname: req.body.firstname,
    lastname: req.body.lastname,
    email: req.body.email,
  };
  const mdp = { password: req.body.password }
  let codedToken = jwt.sign(user, process.env.SECRET, { expiresIn: '1h' });
  let hashedpassword = await bcrypt.hash(mdp.password, 10)

  connection.connect();
  connection.query(`INSERT INTO user(email,password,name,firstname) VALUES('${user.email}','${hashedpassword}','${user.lastname}','${user.firstname}') `, function (err, results, fields) {
    if (user.email === connection.query(`SELECT email FROM user WHERE firstname = '${user.firstname}'`)) {
      console.log('User already created')
    }
  })
 
  res.cookie('codedToken', codedToken, {
    httpOnly: true,
    sameSite: 'strict',
    secure: true,
    maxAge: 60 * 60 * 1000
  })
  console.log(`${codedToken} : Token of the newly registered user`)
  res.send(codedToken)
  next()
})

app.post('/login', (req, res, next) => {
  const user = {
    email: req.body.email,
    password: req.body.password
  }
  let LoginToken = jwt.sign(user, process.env.SECRET, { expiresIn: '1h' })

  res.cookie('LoginToken', LoginToken, {
    httpOnly: true,
    sameSite: 'strict',
    secure: true,
    maxAge: 60 * 60 * 1000
  })
  // console.log(`${LoginToken} : Token of the newly logged user`)
  res.send(LoginToken)

  connection.connect();
  connection.query(`SELECT password FROM user WHERE email = '${user.email}'`, function (err, results, fields) {
    const storedpassword = results
    if (err) throw err

    bcrypt.compare(user.password, storedpassword[0].password, (err, result) => {
      if (err) {
        console.log('Error comparing passwords: ' + err);
      } else if (result) {
        console.log('Password is correct');
      } else {
        console.log('Password is incorrect');
      }
    });
  })
})


app.listen(port, () => {
  console.log(`http://localhost:${port}`);
})