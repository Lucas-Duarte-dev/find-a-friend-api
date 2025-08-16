import { randomUUID } from 'node:crypto'
import { Pet, Prisma } from '@prisma/client'
import { FindManyByCityParams, PetsRepository } from '../pets.repository'
import { InMemoryOrgsRepository } from './in.memory.orgs.repository'

export class InMemoryPetsRepository implements PetsRepository {
  public items: Pet[] = []

  constructor(private orgsRepository: InMemoryOrgsRepository) {}

  async create(data: Prisma.PetCreateInput): Promise<Pet> {
    const pet: Pet = {
      id: randomUUID(),
      name: data.name,
      about: data.about ?? null,
      age: data.age ?? null,
      size: data.size ?? null,
      energy_level: data.energy_level ?? null,
      independence: data.independence ?? null,
      environment: data.environment ?? null,
      requirements: Array.isArray(data.requirements) ? data.requirements : [],
      photos: Array.isArray(data.photos) ? data.photos : [],
      created_at: new Date(),
      org_id: data.org.connect?.id ?? '',
    }

    this.items.push(pet)

    return pet
  }

  async findById(id: string): Promise<null | Pet> {
    const pet = this.items.find((item) => item.id === id)

    if (!pet) {
      return null
    }

    return pet
  }

  async findManyByCity(params: FindManyByCityParams): Promise<Pet[]> {
    const orgsInCity = await this.orgsRepository.findManyByCity(params.city)
    const orgIds = orgsInCity.map((org) => org.id)

    return this.items.filter((pet) => {
      const isInCity = orgIds.includes(pet.org_id)
      const sizeMatch = params.size ? pet.size === params.size : true
      const energyMatch = params.energy_level
        ? pet.energy_level === params.energy_level
        : true
      const independenceMatch = params.independence
        ? pet.independence === params.independence
        : true
      const environmentMatch = params.environment
        ? pet.environment === params.environment
        : true

      return isInCity && sizeMatch && energyMatch && independenceMatch && environmentMatch
    })
  }
}
