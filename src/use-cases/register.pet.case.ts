import { EnergyLevel, Environment, Independence, Pet, Size } from '@prisma/client'
import { PetsRepository } from '@/repositories/pets.repository'
import { OrgsRepository } from '@/repositories/orgs.repository'
import { ResourceNotExistError } from './errors/resource.not.exist'

interface RegisterPetCaseRequest {
  name: string
  about?: string
  age?: string
  size?: Size
  energy_level?: EnergyLevel
  independence?: Independence
  environment?: Environment
  requirements?: string[]
  photos?: string[]
  org_id: string
}

interface RegisterPetCaseResponse {
  pet: Pet
}

export class RegisterPetCase {
  constructor(
    private petsRepository: PetsRepository,
    private orgsRepository: OrgsRepository,
  ) {}

  async execute({
    name,
    about,
    age,
    size,
    energy_level,
    independence,
    environment,
    requirements,
    photos,
    org_id,
  }: RegisterPetCaseRequest): Promise<RegisterPetCaseResponse> {
    const org = await this.orgsRepository.findById(org_id)

    if (!org) {
      throw new ResourceNotExistError()
    }

    const pet = await this.petsRepository.create({
      name,
      about,
      age,
      size,
      energy_level,
      independence,
      environment,
      requirements,
      photos,
      org: {
        connect: {
          id: org_id,
        },
      },
    })

    return {
      pet,
    }
  }
}
