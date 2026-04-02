import express from 'express'
import mongosee from 'mongosee'
import Post from "./Post.js";
import router from './router.js';

const PORT = 5000;
const DB_URL = 'mongodb://admin:mongo721887@192.168.0.62/flowers?authSource=admin'
const app = express()
app.use(express.json())
app.use('/api', router)
app.use('/users', UserRouter)
app.use('/api', router)

async function startApp(){
    try{
        await mongosee.connect(DB_URL)
        app.listen(PORT, () => console.log('SERVER STARTED ON PORT' + PORT)) 
    } catch(e){
        console.log(e)
    }
}

startApp