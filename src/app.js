import express from 'express'
import teacherRoutes from './routes/teacherRoutes.js'
import authRoutes from './auth/authRoutes.js'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/', teacherRoutes)
app.use('/auth', authRoutes)
app.use(cors())


app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
