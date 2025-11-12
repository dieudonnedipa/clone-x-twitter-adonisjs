import Tweet from '#models/tweet'
import { HttpContext } from '@adonisjs/core/http'
import { tweetValidator } from '#validators/tweet'
import app from '@adonisjs/core/services/app'
import { cuid } from '@adonisjs/core/helpers'

export default class TweetsController {
  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!
    const { content, media } = await request.validateUsing(tweetValidator)

    let mediaUrl: string | null = null

    if (media) {
      const fileName = `${cuid()}.${media.extname}`

      await media.move(app.makePath('public/uploads'), {
        name: fileName,
      })

      mediaUrl = `/uploads/${fileName}`
    }

    await user.related('tweets').create({
      content: content,
      mediaUrl: mediaUrl,
    })

    return response.redirect().toPath('/home')
  }

  async show({ params, view }: HttpContext) {
    const tweet = await Tweet.query()
      .where('id', params.id)
      .preload('user')
      .preload('likedBy')
      .preload('parentTweet', (query) => query.preload('user'))
      .withCount('replies')
      .withCount('retweets')
      .preload('replies', (query) => {
        query
          .preload('user')
          .preload('likedBy')
          .withCount('replies')
          .withCount('retweets')
          .orderBy('createdAt', 'asc')
      })
      .firstOrFail()

    return view.render('pages/tweet_detail', { tweet })
  }

  async reply({ params, request, response, auth }: HttpContext) {
    const parentTweet = await Tweet.findOrFail(params.id)
    const user = auth.user!
    const data = await request.validateUsing(tweetValidator)

    await parentTweet.related('replies').create({
      userId: user.id,
      content: data.content,
    })

    return response.redirect().back()
  }

  async like({ params, auth, response, request }: HttpContext) {
    const user = auth.user!
    const tweet = await Tweet.findOrFail(params.id)

    await tweet.load('likedBy')
    const isLiked = tweet.likedBy.some((liker) => liker.id === user.id)

    if (isLiked) {
      await tweet.related('likedBy').detach([user.id])
    } else {
      await tweet.related('likedBy').attach([user.id])
    }

    if (request.ajax()) {
      await tweet.loadCount('likedBy')
      const likesCount = tweet.$extras.likedBy_count
      return response.ok({
        likesCount: likesCount,
        isLiked: !isLiked,
      })
    }

    return response.redirect().back()
  }

  async destroy({ params, auth, response, session }: HttpContext) {
    const user = auth.user!
    const tweet = await Tweet.findOrFail(params.id)

    if (tweet.userId !== user.id) {
      return response.forbidden('Action non autorisée')
    }

    await tweet.delete()

    session.flash('success', 'Tweet supprimé avec succès.')
    return response.redirect().toPath('/home')
  }
}