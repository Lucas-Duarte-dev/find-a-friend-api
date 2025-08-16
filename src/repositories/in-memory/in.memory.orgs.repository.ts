import { OrgsRepository } from '../orgs.repository'
import { randomUUID } from 'node:crypto'
import { Org, Prisma } from '@prisma/client'

export class InMemoryOrgsRepository implements OrgsRepository {
  public items: Org[] = []

  async create(data: Prisma.OrgCreateInput): Promise<Org> {
    const org = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      whatsapp: data.whatsapp,
      password_hash: data.password_hash,
      cep: data.cep,
      state: data.state,
      city: data.city,
      neighborhood: data.neighborhood,
      street: data.street,
      latitude: new Prisma.Decimal(data.latitude.toString()),
      longitude: new Prisma.Decimal(data.longitude.toString()),
      created_at: new Date(),
    }

    this.items.push(org)

    return org
  }

  async findByEmail(email: string): Promise<null | Org> {
    const org = this.items.find((item) => item.email === email)

    if (!org) {
      return null
    }

    return org
  }

  async findById(id: string): Promise<null | Org> {
    const org = this.items.find((item) => item.id === id)

    if (!org) {
      return null
    }

    return org
  }

  async findManyByCity(city: string): Promise<Org[]> {
    return this.items.filter((item) =>
      item.city.toLowerCase().includes(city.toLowerCase()),
    )
  }
}
