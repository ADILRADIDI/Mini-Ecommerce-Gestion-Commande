const mongoose = require('mongoose')


const connectDB = async () => {
    try {
        // await mongoose.connect('mongodb://127.0.0.1:27017/projet-db')
        await mongoose.connect(process.env.MONGODB_URI)

        console.log('mongodb connected')
    }catch (error) {
        console.log('db error',error)
        process.exit(1)
    }
}

module.exports = connectDB ;