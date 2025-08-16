import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { ResourceNotExistError } from '@/use-cases/errors/resource.not.exist'
import { makeRegisterPetCase } from '@/use-cases/factories/make.register.pet.case'

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    name: z.string(),
    about: z.string().optional(),
    age: z.string().optional(),
    size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).optional(),
    energy_level: z.enum(['VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH']).optional(),
    independence: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    environment: z.enum(['SMALL_SPACE', 'MEDIUM_SPACE', 'LARGE_SPACE']).optional(),
    requirements: z.array(z.string()).optional(),
    photos: z.array(z.string()).optional(),
  })

  const {
    name,
    about,
    age,
    size,
    energy_level,
    independence,
    environment,
    requirements,
    photos,
  } = registerBodySchema.parse(request.body)

  try {
    const registerPetCase = makeRegisterPetCase()

    await registerPetCase.execute({
      name,
      about,
      age,
      size,
      energy_level,
      independence,
      environment,
      requirements,
      photos,
      org_id: request.user.sub,
    })
  } catch (err) {
    if (err instanceof ResourceNotExistError) {
      return reply.status(404).send({ message: err.message })
    }

    throw err
  }

  return reply.status(201).send()
}
