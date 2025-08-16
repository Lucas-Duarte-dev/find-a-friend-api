import { FastifyInstance } from 'fastify'
import { verifyJwt } from '@/http/middlewares/verify.jwt'
import { register } from './register.controller'
import { search } from './search.controller'
import { details } from './details.controller'

export async function petsRoutes(app: FastifyInstance) {
  app.get('/pets/search', search)
  app.get('/pets/:id', details)

  app.post('/pets', { onRequest: [verifyJwt] }, register)
}
