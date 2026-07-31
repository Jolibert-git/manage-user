const express = require('express')
const router = express.Router()
const User = require('../models/users')
const multer = require('multer')
const path = require('path')
//---------------------------------------------------
const requireAuth = require('../middleware/auth')

const carpetaUpload = path.join(__dirname, '../upload')

var storage = multer.diskStorage({
    destination: function(req,file, cb){
        cb(null, carpetaUpload)
    },
    filename: function(req,file, cb){
        cb(null, Date.now() + file.originalname)
    }
})

var upload = multer({
    storage: storage
}).single('image')


router.get('/', async (req, res) => {
    try{
        const users = await User.find({})
        res.render('index', {titulo: 'inicio', users: users})
    }catch(error){
        console.log(error)
    }
})

router.get('/add', requireAuth, (req, res)=> {
    res.render('Add', {titulo: 'Add'})
})

router.get('/update/:id', requireAuth, async (req, res) =>{
    const id = req.params.id

    try{
        const user = await User.findById(id)

        if(user == null){
            res.redirect('/')
        }else{
            res.render('update', {
                titulo: 'update',
                user: user
            })
        }

    }catch(error){
        res.status(500).send()
    }
})

router.post('/update/:id', requireAuth, upload, async (req,res) =>{
    const id = req.params.id

    try{
        const user = await User.findById(id)

        user.name = req.body.name,
        user.email = req.body.email,
        user.phone = req.body.phone

        if(!req.file == null){
            user.image = req.file.filename
        }

        await user.save();

        console.log('User updated correctly')
        res.redirect('/')

    }catch(error){
        console.log(error)
    }
})

router.get('/delete/:id', requireAuth, async (req, res) => {
    const id = req.params.id

    try {
        const user = await User.findById(id)

        if (!user) {
            return res.redirect('/')
        }

        await User.findByIdAndDelete(id)

        console.log('User deleted correctly')

        res.redirect('/')

    } catch (error) {
        console.log(error)
        res.redirect('/')
    }
})

router.post('/add', requireAuth, upload , (req, res) =>{
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        image: req.file.filename
    })

    user.save().then(()=>{
        console.log('Guardado correctamente')

        res.redirect('/')
    }).catch((error) => {
        console.log(error)
    })
})


module.exports = router