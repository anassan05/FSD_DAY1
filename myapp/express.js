const express = require('express')
const app = express()
const port = 3002

app.get('/name', (req, res) => {
  res.send('Mohammed Anas')
})
app.get('/regno', (req, res) => {
  res.send('23AI039')
})
app.get('/favcolor', (req, res) => {
  res.send('Green')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})