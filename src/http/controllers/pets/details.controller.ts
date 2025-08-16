import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { ResourceNotExistError } from '@/use-cases/errors/resource.not.exist'
import { makeGetPetDetailsCase } from '@/use-cases/factories/make.get.pet.details.case'

export async function details(request: FastifyRequest, reply: FastifyReply) {
  const detailsParamsSchema = z.object({
    id: z.string().uuid(),
  })

  const { id } = detailsParamsSchema.parse(request.params)

  try {
    const getPetDetailsCase = makeGetPetDetailsCase()

    const { pet } = await getPetDetailsCase.execute({
      id,
    })

    return reply.status(200).send({
      pet,
    })
  } catch (err) {
    if (err instanceof ResourceNotExistError) {
      return reply.status(404).send({ message: err.message })
    }

    throw err
  }
}
