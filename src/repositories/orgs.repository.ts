import { Org, Prisma } from '@prisma/client'

export interface OrgsRepository {
  create(data: Prisma.OrgCreateInput): Promise<Org>
  findByEmail(email: string): Promise<null | Org>
  findById(id: string): Promise<null | Org>
  findManyByCity(city: string): Promise<Org[]>
}
