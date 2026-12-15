import { TeacherRepository } from '../repositories/teacherRepository.js'

const teacherRepository = new TeacherRepository()

const requiredFields = ['nom', 'prenom', 'email', 'bureau', 'secret']

export class TeacherService {
  findAll() {
    return teacherRepository.findAll()
  }

  findById(id) {
    return teacherRepository.findById(id)
  }

  create(data) {
    const missingField = requiredFields.find(
      (field) => typeof data[field] !== 'string' || data[field].trim() === '',
    )

    if (missingField) {
      return { error: 'VALIDATION', field: missingField }
    }

    return teacherRepository.create({
      nom: data.nom.trim(),
      prenom: data.prenom.trim(),
      email: data.email.trim(),
      bureau: data.bureau.trim(),
      secret: data.secret?.trim() || null,  
    })
  }

  update(id, data) {
    const allowedFields = ['nom', 'prenom', 'email', 'bureau', 'secret']
    const updates = Object.fromEntries(
      allowedFields
        .filter((field) => typeof data[field] === 'string')
        .map((field) => [field, data[field].trim()]),
    )

    if (Object.values(updates).some((value) => value === '')) {
      return { error: 'VALIDATION' }
    }

    if (Object.keys(updates).length === 0) {
      return { error: 'VALIDATION' }
    }

    return teacherRepository.update(id, updates)
  }

  delete(id) {
    return teacherRepository.delete(id)
  }
}
