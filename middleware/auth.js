function requireAuth(req, res, next){
    if(!req.session.userId){
        req.session.message = 'Debes iniciar sesión primero'
        return res.redirect('/')
    }
    next()
}

module.exports = requireAuth