import { PrismaPetsRepository } from '@/repositories/prisma/prisma.pets.repository'
import { GetPetDetailsCase } from '../get.pet.details.case'

export function makeGetPetDetailsCase() {
  const petsRepository = new PrismaPetsRepository()
  const getPetDetailsCase = new GetPetDetailsCase(petsRepository)

  return getPetDetailsCase
}