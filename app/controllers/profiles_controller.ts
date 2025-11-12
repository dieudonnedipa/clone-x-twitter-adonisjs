import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
  
  async show({ params, view, response, auth }: HttpContext) {
    try {
      const currentUser = auth.user!

      const user = await User.query()
        .whereILike('username', params.username)
        .withCount('following')
        .withCount('followers')
        .firstOrFail()

      await currentUser.load((loader) => {
        loader.load('following').load('blocking').load('blockedBy').load('pendingFollows')
      })
      
      const isBlockedByProfileUser = currentUser.blockedBy.some((blocker) => blocker.id === user.id)
      if (isBlockedByProfileUser) {
        return response.forbidden("Vous n'êtes pas autorisé à voir ce profil.")
      }
      
      const isFollowing = currentUser.following.some((followed) => followed.id === user.id)
      const isPending = currentUser.pendingFollows.some((pending) => pending.id === user.id)
      const isBlocked = currentUser.blocking.some((blocked) => blocked.id === user.id)

      let canSeeProfile = true
      if (user.isPrivate && user.id !== currentUser.id && !isFollowing) {
        canSeeProfile = false
      }
      
      if (canSeeProfile) {
        await user.load('tweets', (query) => {
          query
            .orderBy('createdAt', 'desc')
            .preload('user')
            .preload('likedBy')
            .preload('parentTweet', (query) => query.preload('user'))
            .preload('originalTweet', (subQuery) => {
              subQuery
                .preload('user')
                .preload('likedBy')
                .withCount('replies')
                .withCount('retweets')
            })
            .withCount('replies')
            .withCount('retweets')
        })
      }

      return view.render('pages/profile', { 
        user, 
        isFollowing, 
        isBlocked, 
        isPending,
        canSeeProfile,
      })

    } catch (error) {
      console.error(error) 
      return response.notFound('Utilisateur non trouvé')
    }
  }

  async following({ params, view, auth, response }: HttpContext) {
    try {
      const currentUser = auth.user!
      const user = await User.query().whereILike('username', params.username).firstOrFail()

      await currentUser.load('following')
      const isFollowing = currentUser.following.some(followed => followed.id === user.id)

      if (user.isPrivate && user.id !== currentUser.id && !isFollowing) {
        return response.forbidden("Les abonnements de ce compte sont privés.")
      }
      
      await user.load('following')

      return view.render('pages/follows', {
        user: user,
        usersToList: user.following,
        title: 'Abonnements'
      })
    } catch (error) {
      return response.notFound('Utilisateur non trouvé')
    }
  }

  async followers({ params, view, auth, response }: HttpContext) {
    try {
      const currentUser = auth.user!
      const user = await User.query().whereILike('username', params.username).firstOrFail()
      
      await currentUser.load('following')
      const isFollowing = currentUser.following.some(followed => followed.id === user.id)

      if (user.isPrivate && user.id !== currentUser.id && !isFollowing) {
        return response.forbidden("Les abonnés de ce compte sont privés.")
      }

      await user.load('followers')
      
      return view.render('pages/follows', {
        user: user,
        usersToList: user.followers,
        title: 'Abonnés'
      })
    } catch (error) {
      return response.notFound('Utilisateur non trouvé')
    }
  }
}