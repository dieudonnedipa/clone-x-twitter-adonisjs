import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { registerValidator, loginValidator } from '#validators/auth'
import mail from '@adonisjs/mail/services/main'
import hash from '@adonisjs/core/services/hash'
import crypto from 'node:crypto'
import VerifyEmailNotification from '#mails/verify_email_notification'

export default class AuthController {
  async storeRegister({ request, response, session }: HttpContext) {
  try {
    const data = await request.validateUsing(registerValidator)

    const user = new User()
    user.fill(data)
    user.username = data.email.split('@')[0]
    user.verificationToken = crypto.randomUUID()
    await user.save()

    console.log(`>>> Tentative d'envoi de l'email à ${user.email}`)
    await mail.send(new VerifyEmailNotification(user))
    console.log(`>>> Commande d'envoi d'email passée sans erreur.`)

    session.flash('success', 'Inscription réussie ! Veuillez consulter vos emails.')
    return response.redirect().toPath('/')

  } catch (error) {
    console.error('ERREUR DE VALIDATION :', error.messages)
    
    session.flashAll()
    session.flash({
      errors: error.messages,
      error_in_form: 'register'
    })
    
    return response.redirect().back()
  }
}

  async verifyEmail({ params, response, session }: HttpContext) {
  console.log(`>>> Tentative de vérification avec le token : ${params.token}`)
  const user = await User.findBy('verificationToken', params.token)

  if (!user) {
    console.error('>>> ÉCHEC : Aucun utilisateur trouvé avec ce token.')
    session.flash({ error: 'Lien de vérification invalide ou expiré.' })
    return response.redirect().toPath('/')
  }

  console.log(`>>> SUCCÈS : Utilisateur trouvé : ${user.email}. Statut isVerified actuel : ${user.isVerified}`)
  
  user.isVerified = true
  user.verificationToken = null
  
  try {
    await user.save()
    console.log(`>>> SAUVEGARDE RÉUSSIE : L'utilisateur ${user.email} est maintenant vérifié.`)
  } catch (error) {
    console.error(`>>> ERREUR DE SAUVEGARDE : Impossible de mettre à jour l'utilisateur.`, error)
  }

  session.flash({ success: 'Votre compte a été vérifié ! Vous pouvez vous connecter.' })
  session.flash('open_modal', 'login')
  return response.redirect().toPath('/')
}

  async storeLogin({ request, response, auth, session }: HttpContext) {
    try {
      const { email, password } = await request.validateUsing(loginValidator)
      
      const user = await User.findBy('email', email)
      if (!user || !(await hash.verify(user.password, password))) {
        throw new Error('Identifiants incorrects')
      }

      if (!user.isVerified) {
        session.flash({
          error: 'Votre compte n\'est pas encore vérifié.',
          error_in_form: 'login'
        })
        return response.redirect().back()
      }

      await auth.use('web').login(user)
      return response.redirect().toPath('/home')

    } catch (error) {
      session.flashAll()
      session.flash({
        error: 'Identifiants incorrects.',
        error_in_form: 'login'
      })
      return response.redirect().back()
    }
  }

  async logout({ auth, response }: HttpContext) {

    console.log('>>> TENTATIVE DE DÉCONNEXION !')
    await auth.use('web').logout()
    return response.redirect().toPath('/')
  }
}