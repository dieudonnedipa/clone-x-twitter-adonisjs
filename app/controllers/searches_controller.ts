import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class SearchesController {
  async handle({ request, view, auth }: HttpContext) {
    const query = request.input('q', '').trim()

    if (query) {
      const users = await User.query()
        .where('name', 'ILIKE', `%${query}%`)
        .orWhere('username', 'ILIKE', `%${query}%`)
        .limit(10)
      
      await auth.user!.load('following')
      
      return view.render('pages/search_results', { query, users })
    }

    return view.render('pages/search_results', { query, users: [] })
  }
}