import { PrismaOrgsRepository } from '@/repositories/prisma/prisma.orgs.repository'
import { AuthenticateOrgCase } from '../authenticate.org.case'

export function makeAuthenticateOrgCase() {
  const orgsRepository = new PrismaOrgsRepository()
  const authenticateOrgCase = new AuthenticateOrgCase(orgsRepository)

  return authenticateOrgCase
}