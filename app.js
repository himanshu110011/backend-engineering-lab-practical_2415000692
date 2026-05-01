const express = require('express')
const session = require('express-session')
const cookieParser = require('cookie-parser')
const app = express()

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}))

app.get('/', (req, res) => {
    if (req.session.user) {
        res.send("Welcome " + req.session.user.username)
    } else if (req.cookies.user) {
        res.send("Last time you logged in as " + req.cookies.user)
    } else {
        res.send("Welcome to website")
    }
})

app.post('/login', (req, res) => {
    let username = req.body.username
    let role = req.body.role
    if (!username || !role) {
        res.send("Enter username and role")
    } else {
        req.session.user = {
            username: username,
            role: role
        }
        res.cookie("user", username)
        res.send("Login done for " + username)
    }
})

app.get('/courses', (req, res) => {
    if (!req.session.user) {
        res.send("Login first")
    } else {
        res.send("You can see courses")
    }
})

app.get('/create-course', (req, res) => {
    if (!req.session.user) {
        res.send("Login first")
    } else {
        if (req.session.user.role == "instructor") {
            res.send("Create course page")
        } else {
            res.send("Only instructor allowed")
        }
    }
})

app.get('/profile', (req, res) => {
    if (!req.session.user) {
        res.send("Login first")
    } else {
        res.send("User: " + req.session.user.username + " Role: " + req.session.user.role)
    }
})

app.get('/logout', (req, res) => {
    req.session.destroy()
    res.clearCookie('connect.sid')
    res.send("Logged out")
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})