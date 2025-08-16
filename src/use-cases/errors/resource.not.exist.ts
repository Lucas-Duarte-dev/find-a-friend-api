export class ResourceNotExistError extends Error {
  constructor() {
    super('Resource does not exist')
    this.name = 'ResourceNotExistError'
  }
}
