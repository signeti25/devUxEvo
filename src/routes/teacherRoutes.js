import express from 'express'
import { TeacherController } from '../controllers/teacherController.js'

const app = express.Router()
app.use(express.json())

const teacherController = new TeacherController()

app.get('/', (req, res) => {
  res.send('Bienvenue chez les Teachers')
})

app.get('/teachers', teacherController.findAll.bind(teacherController))
app.get('/teacher/:id', teacherController.findById.bind(teacherController))
app.post('/teacher', teacherController.create.bind(teacherController))
app.put('/teacher/:id', teacherController.update.bind(teacherController))
app.delete('/teacher/:id', teacherController.delete.bind(teacherController))

export default app
