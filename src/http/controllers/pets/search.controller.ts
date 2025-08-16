import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeSearchPetsCase } from '@/use-cases/factories/make.search.pets.case'

export async function search(request: FastifyRequest, reply: FastifyReply) {
  const searchQuerySchema = z.object({
    city: z.string(),
    size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).optional(),
    energy_level: z.enum(['VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH']).optional(),
    independence: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    environment: z.enum(['SMALL_SPACE', 'MEDIUM_SPACE', 'LARGE_SPACE']).optional(),
  })

  const { city, size, energy_level, independence, environment } = searchQuerySchema.parse(
    request.query,
  )

  const searchPetsCase = makeSearchPetsCase()

  const { pets } = await searchPetsCase.execute({
    city,
    size,
    energy_level,
    independence,
    environment,
  })

  return reply.status(200).send({
    pets,
  })
}
