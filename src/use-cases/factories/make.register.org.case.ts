import { PrismaOrgsRepository } from '@/repositories/prisma/prisma.orgs.repository'
import { RegisterOrgCase } from '../register.org.case'

export function makeRegisterOrgCase() {
  const orgsRepository = new PrismaOrgsRepository()
  const registerOrgCase = new RegisterOrgCase(orgsRepository)

  return registerOrgCase
}