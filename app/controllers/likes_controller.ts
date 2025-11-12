import Tweet from '#models/tweet'
import { HttpContext } from '@adonisjs/core/http'

export default class LikesController {
  async handle({ params, auth, response }: HttpContext) {
    const user = auth.user!
    const tweet = await Tweet.findOrFail(params.id)

    await tweet.load('likedBy')
    const isLiked = tweet.likedBy.some((liker) => liker.id === user.id)

    if (isLiked) {
      await tweet.related('likedBy').detach([user.id])
    } else {
      await tweet.related('likedBy').attach([user.id])
    }

    return response.redirect().back()
  }
}