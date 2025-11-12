import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class BlocksController {
  async handle({ params, auth, response }: HttpContext) {
    const currentUser = auth.user!
    const userToBlock = await User.findOrFail(params.id)

    if (currentUser.id === userToBlock.id) {
      return response.badRequest('Action non autorisée')
    }

    await currentUser.load('blocking')
    const isBlocked = currentUser.blocking.some((blockedUser) => blockedUser.id === userToBlock.id)

    if (isBlocked) {
      await currentUser.related('blocking').detach([userToBlock.id])
    } else {
      await currentUser.related('blocking').attach([userToBlock.id])

      await currentUser.related('following').detach([userToBlock.id])
      await userToBlock.related('following').detach([currentUser.id])
    }

    return response.redirect().back()
  }
}