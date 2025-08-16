import { EnergyLevel, Environment, Independence, Pet, Size } from '@prisma/client'
import { PetsRepository } from '@/repositories/pets.repository'

interface SearchPetsCaseRequest {
  city: string
  size?: Size
  energy_level?: EnergyLevel
  independence?: Independence
  environment?: Environment
}

interface SearchPetsCaseResponse {
  pets: Pet[]
}

export class SearchPetsCase {
  constructor(private petsRepository: PetsRepository) {}

  async execute({
    city,
    size,
    energy_level,
    independence,
    environment,
  }: SearchPetsCaseRequest): Promise<SearchPetsCaseResponse> {
    const pets = await this.petsRepository.findManyByCity({
      city,
      size,
      energy_level,
      independence,
      environment,
    })

    return {
      pets,
    }
  }
}
