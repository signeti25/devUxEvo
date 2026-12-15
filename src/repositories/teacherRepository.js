import { prisma } from '../config/prisma.js'

const isNotFoundError = (error) =>
  error?.code === 'P2025'

export class TeacherRepository {
  findAll() {
    return prisma.teacher.findMany({
      orderBy: { id: 'asc' },
    })
  }

  findById(id) {
    return prisma.teacher.findUnique({
      where: { id },
    })
  }

  create(data) {
    return prisma.teacher.create({
      data,
    })
  }

  async update(id, data) {
    try {
      return await prisma.teacher.update({
        where: { id },
        data,
      })
    } catch (error) {
      if (isNotFoundError(error)) {
        return null
      }

      throw error
    }
  }

  async delete(id) {
    try {
      return await prisma.teacher.delete({
        where: { id },
      })
    } catch (error) {
      if (isNotFoundError(error)) {
        return null
      }

      throw error
    }
  }
}
