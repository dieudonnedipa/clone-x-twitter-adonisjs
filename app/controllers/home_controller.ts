import Tweet from '#models/tweet'
import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
  
  async index({ view, auth }: HttpContext) {
    const user = auth.user!

    await user.load((loader) => {
      loader.load('following').load('blocking').load('blockedBy')
    })

    const followingIds = user.following.map((followedUser) => followedUser.id)

    const blockingIds = user.blocking.map((u) => u.id)
    const blockedByIds = user.blockedBy.map((u) => u.id)
    const ignoredUserIds = [...new Set([...blockingIds, ...blockedByIds])]

    const feedUserIds = [user.id, ...followingIds]
      .filter(id => !ignoredUserIds.includes(id))

    const suggestionExcludeIds = [...new Set([user.id, ...followingIds, ...ignoredUserIds])]

    const [tweets, suggestions] = await Promise.all([
      
      Tweet.query()
        .whereIn('user_id', feedUserIds)
        .preload('user')
        .preload('likedBy')
        .preload('parentTweet', (query) => query.preload('user'))
        .preload('originalTweet', (query) => {
          query
            .preload('user')
            .preload('likedBy')
            .withCount('replies')
            .withCount('retweets')
        })
        .withCount('replies')
        .withCount('retweets')
        .orderBy('createdAt', 'desc')
        .limit(50),

      User.query()
        .whereNotIn('id', suggestionExcludeIds)
        .orderByRaw('RANDOM()')
        .limit(3)
    ])

    return view.render('pages/home', { tweets, suggestions })
  }
}