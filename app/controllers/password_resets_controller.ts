import User from '#models/user'
import ResetPasswordNotification from '#mails/reset_password_notification'
import { HttpContext } from '@adonisjs/core/http'
import mail from '@adonisjs/mail/services/main'
import crypto from 'node:crypto'
import vine from '@vinejs/vine'

export default class PasswordResetsController {

  showLinkRequest({ view }: HttpContext) {
    return view.render('pages/auth/forgot_password')
  }

  async sendLink({ request, response, session }: HttpContext) {
    const { email } = request.only(['email'])
    const user = await User.findBy('email', email)

    if (user) {
      const token = crypto.randomUUID()
      user.resetPasswordToken = token
      await user.save()
      await mail.send(new ResetPasswordNotification(user))
    }

    session.flash('success', 'Si un compte correspondant à cet email existe, un lien de réinitialisation a été envoyé.')
    return response.redirect().back()
  }

  showReset({ params, view }: HttpContext) {
    const token = params.token
    return view.render('pages/auth/reset_password', { token })
  }

  async store({ request, response, session, auth }: HttpContext) {
    const resetPasswordValidator = vine.compile(
      vine.object({
        token: vine.string(),
        password: vine.string().minLength(8).confirmed(),
      })
    )

    try {
      const { token, password } = await request.validateUsing(resetPasswordValidator)
      
      const user = await User.findBy('resetPasswordToken', token)
      
      if (!user) {
        session.flash('error', 'Ce lien de réinitialisation est invalide ou a expiré.')
        return response.redirect().toPath('/forgot-password')
      }

      user.password = password
      user.resetPasswordToken = null
      await user.save()

      await auth.use('web').login(user)

      session.flash('success', 'Votre mot de passe a été réinitialisé et vous êtes maintenant connecté.')
      
      return response.redirect().toPath('/home')

    } catch (error) {
      session.flash('error', 'Les mots de passe ne correspondent pas ou sont trop courts (8 caractères minimum).')
      return response.redirect().back()
    }
  }
}