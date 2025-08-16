import { Pet, Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { FindManyByCityParams, PetsRepository } from '../pets.repository'

export class PrismaPetsRepository implements PetsRepository {
  async create(data: Prisma.PetCreateInput): Promise<Pet> {
    const pet = await prisma.pet.create({
      data,
    })

    return pet
  }

  async findById(id: string): Promise<null | Pet> {
    const pet = await prisma.pet.findUnique({
      where: {
        id,
      },
      include: {
        org: true,
      },
    })

    return pet
  }

  async findManyByCity(params: FindManyByCityParams): Promise<Pet[]> {
    const pets = await prisma.pet.findMany({
      where: {
        org: {
          city: {
            contains: params.city,
            mode: 'insensitive',
          },
        },
        size: params.size,
        energy_level: params.energy_level,
        independence: params.independence,
        environment: params.environment,
      },
      include: {
        org: true,
      },
    })

    return pets
  }
}
