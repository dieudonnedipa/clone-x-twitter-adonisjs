import User from '#models/user'
import { BaseMail } from '@adonisjs/mail'
import env from '#start/env'

export default class ResetPasswordNotification extends BaseMail {
  private user: User

  constructor(user: User) {
    super()
    this.user = user
  }

  get resetUrl() {
    const host = env.get('HOST')
    const port = env.get('PORT')
    const protocol = 'http'

    const token = this.user.resetPasswordToken || ''

    return `${protocol}://${host}:${port}/reset-password/${token}`
  }

  from = 'no-reply@x-clone.com'
  subject = 'Réinitialisation de votre mot de passe'

  prepare() {
    this.message.to(this.user.email).htmlView('emails/reset_password', {
      user: this.user,
      url: this.resetUrl,
    })
  }
}