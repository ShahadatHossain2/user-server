const express = require('express')
const app = express()
const cors = require('cors')
const port = process.env.PORT || 5000

app.get("/", (req, res)=> {
    res.send("User Server Is Running!")
})

app.use(cors())
app.use(express.json())

const users = [
    { id: 1, name: 'shabana', email: 'sabana@gamil.com'},
    { id: 2, name: 'sabnur', email: 'sabnur@gamil.com'},
    { id: 3, name: 'sabila', email: 'sabila@gamil.com'}
]

app.get("/user", (req, res)=> {
    res.send(users)
})

app.post("/user", (req, res)=> {

    console.log('user post method!')
    console.log(req.body)
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser)
    res.send(newUser)
})

app.listen(port, ()=> {
    console.log(`User Server is Running on port : ${port}`)
})