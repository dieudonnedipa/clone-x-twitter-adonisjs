import User from '#models/user'
import Tweet from '#models/tweet'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    console.log('--- Création des utilisateurs ---')
    await User.createMany([
      {
        name: 'Test User 1',
        email: 'testuser1@example.com',
        username: 'testuser1',
        password: 'password',
        isVerified: true,
      },
      {
        name: 'Test User 2',
        email: 'testuser2@example.com',
        username: 'testuser2',
        password: 'password',
        isVerified: true,
      },
    ])
    console.log('--- Utilisateurs créés ---')


    console.log('--- Création des tweets ---')
    const user1 = await User.findByOrFail('email', 'testuser1@example.com')
    const user2 = await User.findByOrFail('email', 'testuser2@example.com')

    const user1Tweet = await Tweet.create({
      userId: user1.id,
      content: 'Salut le monde ! Ceci est mon premier tweet sur CloneX ! #AdonisJS',
    })

    await Tweet.create({
      userId: user2.id,
      content: 'Je découvre cette super application, c\'est incroyable !',
    })

    await Tweet.create({
      userId: user2.id,
      content: 'Bienvenue ! Super de te voir ici.',
      parentTweetId: user1Tweet.id,
    })
    console.log('--- Tweets créés ---')


    console.log('--- Création des abonnements ---')
    await user1.related('following').attach({
      [user2.id]: {
        status: 'accepted',
      },
    })
    console.log('--- Abonnements créés ---')
    console.log('--- Seeding terminé avec succès ! ---')
  }
}