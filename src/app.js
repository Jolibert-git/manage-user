require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const router = require('../routes/routes')

//-------------------------------------------------------------
const authRoutes = require('../routes/auth')   // <-- nuevo

const app = express();
const PORT = process.env.PORT || 4000

//connection 
mongoose.connect(process.env.DB)
const db = mongoose.connection
db.on('error', (error) => console.log(error))
db.once('open', () => console.log("Conectador a la basade datos"))

//midleware 
app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.use(session({
    secret: "Mi palabra clave",
    saveUninitialized: true,
    resave: false
}))

app.use((req, res, next) => {
    res.locals.message = req.session.message
    delete req.session.message
    next()
})

//-------------------------------------------------------------
app.use((req, res, next) => {           // <-- nuevo
    res.locals.needLogin = !req.session.userId
    next()
})

app.use(express.static('upload'))

//comfigurar motor de plantilla 
app.set('view engine', 'ejs')

//-------------------------------------------------------------
app.use('', authRoutes)   // <-- nuevo

app.use('',router)

app.listen(PORT, ()=>{
    console.log(`Servidor inicioando eb http://localhost:${PORT}`)
})

