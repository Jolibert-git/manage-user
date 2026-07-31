const mongoose = require('mongoose')

const passwordRegistrationSchema = new mongoose.Schema({
    key: {
        type: String,
        required: true
    }
}, { collection: 'password_registration' })

const PasswordRegistration = mongoose.model('PasswordRegistration', passwordRegistrationSchema)

module.exports = PasswordRegistration