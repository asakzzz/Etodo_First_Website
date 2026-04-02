require('dotenv').config({path : './../../.env'});//changement requis
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST || 'db',//changement requis
  user: process.env.MYSQL_USER,//changement requis
  password: process.env.MYSQL_ROOT_PASSWORD,//changement requis
  database: process.env.MYSQL_DATABASE//changement requis
})

router.get('/', (req, res, next) => {
  let authHeader = (req.headers.cookie).split(" ");
  const codedToken = authHeader[0].slice(11)
  const infos = jwt.verify(codedToken.replace(';', ''), process.env.SECRET);//changement requis
  const mail = infos.email
  
  connection.connect();
  connection.query(`SELECT * FROM user WHERE email = '${mail}' `, function (err, results, fields) {
    if (err) throw err
    res.send(results);
    next()
  });
});

router.get('/:id', (req, res, next) => {
 const id = req.params.id;
  connection.connect();
  connection.query(`SELECT * FROM user WHERE id = ? `, [id] ,  function (err, results, fields) {
    if (err) throw err
    res.send(results);
    next()
  });
});

router.get('/todos', (req, res, next) => {
  connection.connect();
  connection.query('SELECT todo.id,title,description,todo.created_at,due_time,status,user_id FROM todo JOIN user ON user.id = todo.user_id;', function (err, results, fields) {
    if (err) throw err 
    res.send(results);
    next()
  });
});

router.get('/', (req, res, next) => { 
  connection.connect();
  connection.query(`SELECT * FROM user`, function (err, results, fields) {
    if (err) throw err
    res.send(results);
    next();
  })
})

router.get('/:email', (req, res, next) => {
  const email = req.params.email
  connection.connect();
  connection.query(`SELECT * FROM user WHERE email = '${email}'`, function (err, results, fields) {
    if (err) throw err
    res.send(results);
    next();
  })
})

router.put('/', (req, res, next) => { 
  const update = {
        password : req.body.password,
        firstname : req.body.firstname,
        name : req.body.name,
        id : req.body.id
    }
  connection.connect()
  connection.query(`UPDATE user SET , password = '${update.password}', firstname = '${update.firstname}', name = '${update.name}' WHERE id = ${update.id}`, function (err, results, fields) {  //need to have front to make form
    if (err) throw err
    next() 
  })
})

router.delete('/', (req, res, next) => {
  const del = {
    id : req.body.id
  }
  connection.connect();
  connection.query(`DELETE FROM user WHERE id = ${del.id}`)
  if (err) throw err
  res.json(`msg : Successfully deleted record number : ${del.id}`)
  next()
})
////////////////////////////////////
module.exports = router