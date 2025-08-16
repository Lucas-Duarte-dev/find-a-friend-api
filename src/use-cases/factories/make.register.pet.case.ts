import { PrismaPetsRepository } from '@/repositories/prisma/prisma.pets.repository'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma.orgs.repository'
import { RegisterPetCase } from '../register.pet.case'

export function makeRegisterPetCase() {
  const petsRepository = new PrismaPetsRepository()
  const orgsRepository = new PrismaOrgsRepository()
  const registerPetCase = new RegisterPetCase(petsRepository, orgsRepository)

  return registerPetCase
}
