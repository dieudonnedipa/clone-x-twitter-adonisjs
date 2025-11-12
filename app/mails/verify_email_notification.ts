import User from '#models/user'
import { BaseMail } from '@adonisjs/mail'
import env from '#start/env'

export default class VerifyEmailNotification extends BaseMail {
  private user: User

  constructor(user: User) {
    super()
    this.user = user
  }

  from = env.get('MAIL_FROM') || 'no-reply@example.com'
  subject = 'Vérifiez votre adresse email pour X Clone'

  prepare() {
    this.message
      .to(this.user.email)
      .htmlView('emails/verify_email', {
        user: this.user,
        token: this.user.verificationToken,
      })
  }
}