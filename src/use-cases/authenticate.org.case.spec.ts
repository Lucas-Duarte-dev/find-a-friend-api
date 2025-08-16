import { beforeEach, describe, expect, it } from 'vitest'
import { hash } from 'bcryptjs'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in.memory.orgs.repository'
import { AuthenticateOrgCase } from './authenticate.org.case'
import { InvalidCredentialsError } from './errors/invalid.credentials.error'

let orgsRepository: InMemoryOrgsRepository
let sut: AuthenticateOrgCase

describe('Authenticate Org Case', () => {
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new AuthenticateOrgCase(orgsRepository)
  })

  it('should be able to authenticate an org', async () => {
    await orgsRepository.create({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password_hash: await hash('123456', 6),
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    const { org } = await sut.execute({
      email: 'contact@petsparadise.com',
      password: '123456',
    })

    expect(org.id).toEqual(expect.any(String))
  })

  it('should not be able to authenticate with wrong email', async () => {
    await expect(() =>
      sut.execute({
        email: 'wrong@example.com',
        password: '123456',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should not be able to authenticate with wrong password', async () => {
    await orgsRepository.create({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password_hash: await hash('123456', 6),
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
        email: 'contact@petsparadise.com',
        password: 'wrong-password',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
