const express = require("express");
const app=express();
function authMiddleware(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).send('Access denied');
  next(); // continue if token exists
}

app.get('/dashboard', authMiddleware, (req, res) => {
  res.send('Welcome to Dashboard');
});

app.get('/users', (req, res) => {
  console.log(req.query.role);   // "admin"
  
  console.log(req.query.active); // "true"
  console.log(req.query.status)
  res.send('Filtered users');
});


app.listen(3000,()=>{
    console.log("http://localhost:3000")
})
