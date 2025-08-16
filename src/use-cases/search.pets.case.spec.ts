import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in.memory.orgs.repository'
import { InMemoryPetsRepository } from '@/repositories/in-memory/in.memory.pets.repository'
import { SearchPetsCase } from './search.pets.case'

let orgsRepository: InMemoryOrgsRepository
let petsRepository: InMemoryPetsRepository
let sut: SearchPetsCase

describe('Search Pets Case', () => {
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    petsRepository = new InMemoryPetsRepository(orgsRepository)
    sut = new SearchPetsCase(petsRepository)
  })

  it('should be able to search for pets by city', async () => {
    const org = await orgsRepository.create({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password_hash: 'hashed-password',
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    await petsRepository.create({
      name: 'Buddy',
      about: 'Friendly dog',
      size: 'MEDIUM',
      org: {
        connect: {
          id: org.id,
        },
      },
    })

    await petsRepository.create({
      name: 'Whiskers',
      about: 'Calm cat',
      size: 'SMALL',
      org: {
        connect: {
          id: org.id,
        },
      },
    })

    const { pets } = await sut.execute({
      city: 'São Paulo',
    })

    expect(pets).toHaveLength(2)
    expect(pets).toEqual([
      expect.objectContaining({ name: 'Buddy' }),
      expect.objectContaining({ name: 'Whiskers' }),
    ])
  })

  it('should be able to search for pets by city and size', async () => {
    const org = await orgsRepository.create({
      name: 'Pets Paradise',
      email: 'contact@petsparadise.com',
      whatsapp: '11999999999',
      password_hash: 'hashed-password',
      cep: '12345678',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua das Flores, 123',
      latitude: -23.5505,
      longitude: -46.6333,
    })

    await petsRepository.create({
      name: 'Buddy',
      about: 'Friendly dog',
      size: 'MEDIUM',
      org: {
        connect: {
          id: org.id,
        },
      },
    })

    await petsRepository.create({
      name: 'Whiskers',
      about: 'Calm cat',
      size: 'SMALL',
      org: {
        connect: {
          id: org.id,
        },
      },
    })

    const { pets } = await sut.execute({
      city: 'São Paulo',
      size: 'SMALL',
    })

    expect(pets).toHaveLength(1)
    expect(pets).toEqual([expect.objectContaining({ name: 'Whiskers' })])
  })

  it('should return empty array when no pets found in city', async () => {
    const { pets } = await sut.execute({
      city: 'Nonexistent City',
    })

    expect(pets).toHaveLength(0)
  })
})
