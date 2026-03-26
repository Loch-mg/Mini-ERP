import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import 'dotenv/config'

const app = express()

app.use(express.json())
app.use(cors())
app.use(helmet())

const BASE_URL = process.env.BASE_URL
const PORT = process.env.PORT

app.listen(PORT, ()=> {
    console.log(`Servidor rodando em ${BASE_URL}`)
})