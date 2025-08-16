import { Pet } from '@prisma/client'
import { PetsRepository } from '@/repositories/pets.repository'
import { ResourceNotExistError } from './errors/resource.not.exist'

interface GetPetDetailsCaseRequest {
  id: string
}

interface GetPetDetailsCaseResponse {
  pet: Pet
}

export class GetPetDetailsCase {
  constructor(private petsRepository: PetsRepository) {}

  async execute({
    id,
  }: GetPetDetailsCaseRequest): Promise<GetPetDetailsCaseResponse> {
    const pet = await this.petsRepository.findById(id)

    if (!pet) {
      throw new ResourceNotExistError()
    }

    return {
      pet,
    }
  }
}