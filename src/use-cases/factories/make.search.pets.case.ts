import { PrismaPetsRepository } from '@/repositories/prisma/prisma.pets.repository'
import { SearchPetsCase } from '../search.pets.case'

export function makeSearchPetsCase() {
  const petsRepository = new PrismaPetsRepository()
  const searchPetsCase = new SearchPetsCase(petsRepository)

  return searchPetsCase
}