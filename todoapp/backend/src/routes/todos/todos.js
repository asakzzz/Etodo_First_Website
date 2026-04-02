require('dotenv').config({path : './../../.env'});//changement requis
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,//changement requis
    user: process.env.MYSQL_USER,//changement requis
    password: process.env.MYSQL_ROOT_PASSWORD,//changement requis
    database: process.env.MYSQL_DATABASE//changement requis
})


router.get('/', (req, res, next) => {
    connection.connect();
    connection.query('SELECT * FROM todo', function (err, results, fields) {
        if (err) throw err;
        res.send(results);
        next()
    });
});


router.get('/:id', (req, res, next) => {
    const id = req.params.id
    connection.connect()
    connection.query(`SELECT * FROM todo WHERE id = '${id}'`, function (err, results, fields) {
        if (err) throw err
        res.send(results);
        next();
    })
})


router.post('/' , (req,res,next) => {
    const insert  = {
        title : req.body.title,
        description : req.body.description,
        due_time : req.body.due_time,
        status : req.body.status,
        user_id : req.body.user_id,
    }
    connection.connect();
    connection.query(`INSERT INTO todo(title,description,due_time,status,user_id) VALUES('${insert.title}','${insert.description}','${insert.due_time}','${insert.status}','${insert.user_id}')` , function (err, results, fields) {
    if(err) throw err
    next();
})
})

router.put('/', (req,res,next) => {
    const update = {
        id : req.body.id,
        title : req.body.title,
        description : req.body.description,
        due_time : req.body.due_time,
        status : req.body.status,
        user_id : req.body.user_id,
    }
    connection.connect();
    connection.query(`UPDATE todo SET title = '${update.title}', description = '${update.description}', due_time = '${update.due_time}', status = '${update.status}', user_id = ${update.user_id}  WHERE id = '${update.id}'` ,function (err, results, fields) { //change this one
        if (err) throw err
        next();
    })
})

router.delete('/' , (req,res,next) => {
     const del = {
        id : req.body.id
    }
    connection.connect();
    connection.query(`DELETE FROM todo WHERE id = '${del.id}'` ,function (err, results, fields) {
        if (err) throw err
        next();
    })
})

/////////////////////////////////
module.exports = router