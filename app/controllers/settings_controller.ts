import { HttpContext } from '@adonisjs/core/http'
import { settingsValidator, passwordValidator } from '#validators/setting'
import hash from '@adonisjs/core/services/hash'

export default class SettingsController {
  async showProfile({ view, auth }: HttpContext) {
    const user = auth.user!
    return view.render('pages/settings/profile', { user })
  }

  async updateProfile({ request, response, auth, session }: HttpContext) {
    const user = auth.user!
    const data = await request.validateUsing(settingsValidator)

    user.merge(data)

    user.isPrivate = !!data.isPrivate

    await user.save()

    session.flash('success', 'Votre profil a été mis à jour avec succès.')
    return response.redirect().back()
  }

  async updatePassword({ request, response, auth, session }: HttpContext) {
    const user = auth.user!

    const data = await request.validateUsing(passwordValidator)

    if (!(await hash.verify(user.password, data.current_password))) {
      session.flash('errors', {
        current_password: 'Le mot de passe actuel est incorrect.'
      })
      session.flashAll()
      return response.redirect().back()
    }
    
    if (data.current_password === data.password) {
      session.flash('errors', {
        password: 'Le nouveau mot de passe doit être différent de l\'ancien.'
      })
      session.flashAll()
      return response.redirect().back()
    }

    user.password = data.password
    await user.save()

    session.flash('success', 'Votre mot de passe a été changé avec succès.')
    return response.redirect().back()
  }
}