import { TeacherService } from '../services/teacherService.js'

const teacherService = new TeacherService()

const parseId = (value) => {
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : null
}

export class TeacherController {
  async findAll(req, res) {
    try {
      const teachers = await teacherService.findAll()
      return res.status(200).json(teachers)
    } catch (error) {
      return res.status(500).json({ message: 'Error getting teachers' })
    }
  }

  async findById(req, res) {
    const id = parseId(req.params.id)

    if (!id) {
      return res.status(400).json({ message: 'Invalid teacher id' })
    }

    try {
      const teacher = await teacherService.findById(id)

      if (!teacher) {
        return res.status(404).json({ message: 'Teacher not found' })
      }

      return res.status(200).json(teacher)
    } catch (error) {
      return res.status(500).json({ message: 'Error fetching teacher' })
    }
  }

  async create(req, res) {
    try {
      const result = await teacherService.create(req.body)

      if (result?.error === 'VALIDATION') {
        return res.status(400).json({
          message: `Invalid teacher data: ${result.field ?? 'no fields provided'}`,
        })
      }

      return res.status(201).json(result)
    } catch (error) {
      return res.status(500).json({ message: 'Error creating teacher' })
    }
  }

  async update(req, res) {
    const id = parseId(req.params.id)

    if (!id) {
      return res.status(400).json({ message: 'Invalid teacher id' })
    }

    try {
      const result = await teacherService.update(id, req.body)

      if (result?.error === 'VALIDATION') {
        return res.status(400).json({ message: 'Invalid teacher data' })
      }

      if (!result) {
        return res.status(404).json({ message: 'Teacher not found' })
      }

      return res.status(200).json(result)
    } catch (error) {
      return res.status(500).json({ message: 'Error updating teacher' })
    }
  }

  async delete(req, res) {
    const id = parseId(req.params.id)

    if (!id) {
      return res.status(400).json({ message: 'Invalid teacher id' })
    }

    try {
      const deleted = await teacherService.delete(id)

      if (!deleted) {
        return res.status(404).json({ message: 'Teacher not found' })
      }

      return res.status(200).json({
        message: `Teacher with id ${id} deleted successfully`,
      })
    } catch (error) {
      return res.status(500).json({ message: 'Error deleting teacher' })
    }
  }
}
