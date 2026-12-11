import { AsyncTeacherManager } from './services/AsyncTeacherManager.js'
import express from 'express'
import teacherRoutes from './routes/teacherRoutes.js'

const manager = new AsyncTeacherManager()
const teachers = []

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/', teacherRoutes)

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
