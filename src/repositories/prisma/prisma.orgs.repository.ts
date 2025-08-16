import { Org, Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { OrgsRepository } from '../orgs.repository'

export class PrismaOrgsRepository implements OrgsRepository {
  async create(data: Prisma.OrgCreateInput): Promise<Org> {
    const org = await prisma.org.create({
      data,
    })

    return org
  }

  async findByEmail(email: string): Promise<null | Org> {
    const org = await prisma.org.findUnique({
      where: {
        email,
      },
    })

    return org
  }

  async findById(id: string): Promise<null | Org> {
    const org = await prisma.org.findUnique({
      where: {
        id,
      },
    })

    return org
  }

  async findManyByCity(city: string): Promise<Org[]> {
    const orgs = await prisma.org.findMany({
      where: {
        city: {
          contains: city,
          mode: 'insensitive',
        },
      },
    })

    return orgs
  }
}
