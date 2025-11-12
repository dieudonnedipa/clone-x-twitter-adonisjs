import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class FollowsController {
  
  async handle({ params, auth, response, request }: HttpContext) {
    const currentUser = auth.user!
    const userToFollow = await User.findOrFail(params.id)

    if (currentUser.id === userToFollow.id) {
      if (request.ajax()) {
        return response.badRequest({ message: 'Vous ne pouvez pas vous suivre vous-même.' })
      }
      return response.redirect().back()
    }

    await currentUser.load('blockedBy')
    const isBlockedByUserToFollow = currentUser.blockedBy.some(blocker => blocker.id === userToFollow.id)

    if (isBlockedByUserToFollow) {
      if (request.ajax()) {
        return response.forbidden({ message: 'Action non autorisée.' })
      }
      return response.forbidden('Action non autorisée')
    }

    await currentUser.load('following')
    await currentUser.load('pendingFollows')

    const isFollowing = currentUser.following.some((u) => u.id === userToFollow.id)
    const isPending = currentUser.pendingFollows.some((u) => u.id === userToFollow.id)

    if (isFollowing) {
      await currentUser.related('following').detach([userToFollow.id])
    } else if (isPending) {
      await currentUser.related('pendingFollows').detach([userToFollow.id])
    } else {
      if (userToFollow.isPrivate) {
        await currentUser.related('pendingFollows').attach({
          [userToFollow.id]: { status: 'pending' }
        })
      } else {
        await currentUser.related('following').attach({
          [userToFollow.id]: { status: 'accepted' }
        })
      }
    }
    
    if (request.ajax()) {
      await userToFollow.loadCount('followers')
      await currentUser.loadCount('following')

      return response.ok({
        followersCount: userToFollow.$extras.followers_count,
        followingCount: currentUser.$extras.following_count,
        isFollowing: !isFollowing,
      })
    }

    return response.redirect().back()
  }
}