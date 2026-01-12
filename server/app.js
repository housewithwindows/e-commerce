const express = require('express')
const cookiParser = require('cookie-parser')
const dotenv = require('dotenv')
const productRouter = require('./router/product.router')
const cors = require('cors')
const authRouter = require('./router/auth.router')
const mongoose = require('mongoose')


const app = express()
dotenv.config()


app.use(cors())


app.use('/api/laptops',productRouter)
app.use('/api/auth',authRouter)

app.use(express.json())
app.use(cookiParser())


mongoose.connect(process.env.DB_CONNECTION)
    .then(() => {
        console.log('connected to MongoDB');
        app.listen(process.env.PORT, () => {
            console.log(`Running at port ${process.env.PORT}`);
        });
    })
    .catch(err => {
        console.error('Fix this', err);
        process.exit(1);
});