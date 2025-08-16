import { Org } from '@prisma/client'
import { OrgsRepository } from '@/repositories/orgs.repository'
import { compare } from 'bcryptjs'
import { InvalidCredentialsError } from './errors/invalid.credentials.error'

interface AuthenticateOrgCaseRequest {
  email: string
  password: string
}

interface AuthenticateOrgCaseResponse {
  org: Org
}

export class AuthenticateOrgCase {
  constructor(private orgsRepository: OrgsRepository) {}

  async execute({
    email,
    password,
  }: AuthenticateOrgCaseRequest): Promise<AuthenticateOrgCaseResponse> {
    const org = await this.orgsRepository.findByEmail(email)

    if (!org) {
      throw new InvalidCredentialsError()
    }

    const doesPasswordMatches = await compare(password, org.password_hash)

    if (!doesPasswordMatches) {
      throw new InvalidCredentialsError()
    }

    return {
      org,
    }
  }
}
