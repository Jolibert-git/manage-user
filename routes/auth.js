const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const AuthUser = require('../models/authUser')
const PasswordRegistration = require('../models/passwordRegistration')

router.post('/login', async (req, res) => {
    const { email, password } = req.body

    try{
        const account = await AuthUser.findOne({ email: email.toLowerCase().trim() })

        if(!account){
            req.session.message = 'Correo o contraseña incorrectos'
            return res.redirect(req.get('Referer') || '/')
        }

        const isMatch = await bcrypt.compare(password, account.password)

        if(!isMatch){
            req.session.message = 'Correo o contraseña incorrectos'
            return res.redirect(req.get('Referer') || '/')
        }

        req.session.userId = account._id
        res.redirect('/')

    }catch(error){
        console.log(error)
        req.session.message = 'Ocurrió un error al iniciar sesión'
        res.redirect(req.get('Referer') || '/')
    }
})

router.post('/register', async (req, res) => {
    const { email, password, masterKey } = req.body

    try{
        const registration = await PasswordRegistration.findOne({})

        if(!registration){
            req.session.message = 'No hay una clave de registro configurada'
            return res.redirect(req.get('Referer') || '/')
        }

        const keyMatches = await bcrypt.compare(masterKey, registration.key)

        if(!keyMatches){
            req.session.message = 'Clave de registro incorrecta'
            return res.redirect(req.get('Referer') || '/')
        }

        const existingUser = await AuthUser.findOne({ email: email.toLowerCase().trim() })

        if(existingUser){
            req.session.message = 'Ese correo ya está registrado'
            return res.redirect(req.get('Referer') || '/')
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newAccount = await AuthUser.create({
            email: email.toLowerCase().trim(),
            password: hashedPassword
        })

        req.session.userId = newAccount._id
        res.redirect('/')

    }catch(error){
        console.log(error)
        req.session.message = 'Ocurrió un error al registrarse'
        res.redirect(req.get('Referer') || '/')
    }
})

router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/')
    })
})

module.exports = router