import Tweet from '#models/tweet'
import { HttpContext } from '@adonisjs/core/http'

export default class RetweetsController {
  async handle({ params, auth, response }: HttpContext) {
    console.log(`--- DEBUG RetweetsController ---`)
    const user = auth.user!
    console.log(`Utilisateur qui retweete : ID ${user.id}`)
    console.log(`Tweet original à retweeter : ID ${params.id}`)
    
    try {
      const originalTweet = await Tweet.findOrFail(params.id)

      const existingRetweet = await Tweet.query()
        .where('user_id', user.id)
        .where('original_tweet_id', originalTweet.id)
        .first()

      if (existingRetweet) {
        try {
          await existingRetweet.delete()
        } catch (error) {
        }
      } else {
        try {
            await Tweet.create({
            userId: user.id,
            originalTweetId: originalTweet.id,
            content: null,
          })
        } catch (error) {
        }
      }
    } catch (error) {
    }
    
    return response.redirect().back()
  }
}
