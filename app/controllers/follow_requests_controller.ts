import { HttpContext } from '@adonisjs/core/http'

export default class FollowRequestsController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    await user.load('followRequests')
    return view.render('pages/follow_requests', { requests: user.followRequests })
  }

  async accept({ params, auth, response }: HttpContext) {
    const user = auth.user!
    await user.related('followRequests')
      .pivotQuery()
      .where('follower_id', params.userId)
      .update({ status: 'accepted' })
    
    return response.redirect().back()
  }

  async refuse({ params, auth, response }: HttpContext) {
    const user = auth.user!
    await user.related('followRequests').detach([params.userId])
    return response.redirect().back()
  }
}