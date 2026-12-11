import { AsyncTeacherManager } from '../services/AsyncTeacherManager.js'
import express from 'express'

const app = express.Router()
app.use(express.json())

const manager = new AsyncTeacherManager()

app.get('/', (req, res) => {
  res.send('Bienvenue chez les Teachers')
})

app.get('/loadTeacher', async (req, res) => {
  try {
    const teachers = await manager.loadTeachers()
    if (!teachers) {
      return res.status(404).send('No Teachers loaded')
    }
    res.status(200).json(teachers)
  } catch (error) {
    res.status(500).json({ message: 'Error Loading Teachers' })
  }
})

app.get('/teachers', async (req, res) => {
  try {
    const teachers = await manager.findAll()
    if (!teachers) {
      return res.status(500).json({ message: 'No teachers Found' })
    }
    return res.status(200).json(teachers)
  } catch (err) {
    return res.status(500).json({ message: 'Error getting teachers' })
  }
})

app.get('/teacher/:id', async (req, res) => {
  try {
    const teacher = await manager.loadTeacherById(req.params.id)
    if (!teacher) {
      return res
        .status(404)
        .json({ message: `No teacher with id : ${req.params.id} found` })
    }
    return res.status(200).json(teacher)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching teacher' })
  }
})

app.post('/teacher', async (req, res) => {
  try {
    const newTeacher = await manager.create(req.body)
    return res.status(201).json(newTeacher)
  } catch (err) {
    return res.status(500).json({ message: 'Error creating teacher' })
  }
})

app.put('/teacher/:id', async (req, res) => {
  try {
    const update = await manager.update(req.params.id, req.body)
    if (!update) {
      return res
        .status(404)
        .json({ message: 'Not able to update this teacher' })
    }
    return res.status(200).json(update)
  } catch (err) {
    return res.status(500).json({ message: 'Error updating teacher' })
  }
})

app.delete('/teacher/:id', async (req, res) => {
  try {
    const deleted = await manager.delete(req.params.id)
    if (!deleted) {
      return res.status(404).json({ message: 'Teacher not found' })
    }
    return res.status(200).json({
      message: `Teacher with id ${req.params.id} deleted successfully`,
    })
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting teacher' })
  }
})

export default app
