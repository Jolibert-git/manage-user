require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const PasswordRegistration = require('./models/passwordRegistration')

const MASTER_KEY = 'CLAVE123'   // <-- cámbiala por la clave que quieras usar

async function seed(){
    await mongoose.connect(process.env.DB)

    const existing = await PasswordRegistration.findOne({})
    if(existing){
        console.log('Ya existe una clave guardada. Bórrala en la BD primero si quieres cambiarla.')
        process.exit(0)
    }

    const hashed = await bcrypt.hash(MASTER_KEY, 10)
    await PasswordRegistration.create({ key: hashed })

    console.log('Clave maestra guardada correctamente')
    process.exit(0)
}

seed()