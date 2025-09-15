// import "dotenv/config"
import  express from 'express'
import cors from 'cors'
// import { router, initRoutes } from './routes/index.ts'

const PORT = 3000

const app = express()

app.use(cors())
app.use(express.json())

app.get('/hola', (req,res)=>{
    res.json("hola");
})

app.listen(PORT, () => {
    console.log("Servidor corriendo en 3000")
})