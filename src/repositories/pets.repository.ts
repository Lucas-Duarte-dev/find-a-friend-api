import { EnergyLevel, Environment, Independence, Pet, Prisma, Size } from '@prisma/client'

export interface FindManyByCityParams {
  city: string
  size?: Size
  energy_level?: EnergyLevel
  independence?: Independence
  environment?: Environment
}

export interface PetsRepository {
  create(data: Prisma.PetCreateInput): Promise<Pet>
  findById(id: string): Promise<null | Pet>
  findManyByCity(params: FindManyByCityParams): Promise<Pet[]>
}
