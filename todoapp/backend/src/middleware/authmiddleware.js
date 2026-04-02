require('dotenv').config({path : './../.env'});//changement requis
const jwt = require('jsonwebtoken');

const authenticateJWT = (req, res, next) => {
  try {
     //need to delete the first 11 char
    let authHeader = (req.headers.cookie).split(" ");
    const codedToken = authHeader[0].slice(11)
    let LoginToken = authHeader[1].slice(11) //find a way to grab other token
    if (!authHeader) {
      return res.json({ 'message': 'Authorization header missing' });
    }
    if (!codedToken || !LoginToken) {
      return res.json({ 'message': 'No token, authorization denied' });
    }
    try {
      jwt.verify(codedToken.replace(';', ''), process.env.SECRET);//changement requis
      jwt.verify(LoginToken, process.env.SECRET);//changement requis
      next();
    } catch (err) {
      console.log(err + '1')
      return res.json({ 'message': 'Token is not valid' });
    }
  } catch (err) {
    return res.json({err : 'user not logged in'})
  }
}
module.exports = authenticateJWT 
