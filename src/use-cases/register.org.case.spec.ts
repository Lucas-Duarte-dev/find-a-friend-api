import { beforeEach, describe, expect, it } from 'vitest'
import { compare } from 'bcryptjs'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in.memory.orgs.repository'
import { RegisterOrgCase } from './register.org.case'
import { OrgAlreadyExistsError } from './errors/org.already.exists'

let orgsRepository: InMemoryOrgsRepository
let sut: RegisterOrgCase

describe('Register Org Case', () => {
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new RegisterOrgCase(orgsRepository)
  })

  it('should be able to register a new org', async () => {
    const { org } = await sut.execute({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password: '123456',
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    expect(org.id).toEqual(expect.any(String))
  })

  it('should hash org password upon registration', async () => {
    const { org } = await sut.execute({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password: '123456',
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    const isPasswordCorrectlyHashed = await compare('123456', org.password_hash)

    expect(isPasswordCorrectlyHashed).toBe(true)
  })

  it('should not be able to register with same email twice', async () => {
    const email = 'contact@petsparadise.com'

    await sut.execute({
      name: 'Pets Paradise',
      email,
      whatsapp: '11999999999',
      password: '123456',
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    await expect(() =>
      sut.execute({
        name: 'Another Org',
        email,
        whatsapp: '11999999999',
        password: '123456',
        cep: '12345678',
        state: 'SP',
        city: 'São Paulo',
        neighborhood: 'Centro',
        street: 'Rua das Flores, 123',
        latitude: -23.5505,
        longitude: -46.6333,
      }),
    ).rejects.toBeInstanceOf(OrgAlreadyExistsError)
  })
})
