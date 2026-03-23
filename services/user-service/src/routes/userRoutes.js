const express = require('express')
const route = express.Router();
const {register, login, getUsers, getUser, updateUser, deleteUser} = require('../controllers/userController')
const auth = require('../middlewares/authMiddleware')

route.post('/register', register)
route.post('/login', login)

route.get('/', auth, getUsers)
route.get('/:id', auth, getUser)
route.put('/:id', auth, updateUser)
route.delete('/:id', auth, deleteUser)

module.exports = route