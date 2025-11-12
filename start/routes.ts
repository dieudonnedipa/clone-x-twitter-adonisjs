import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

const AuthController = () => import('#controllers/auth_controller')
const HomeController = () => import('#controllers/home_controller')
const TweetsController = () => import('#controllers/tweets_controller')
const FollowsController = () => import('#controllers/follows_controller')
const ProfilesController = () => import('#controllers/profiles_controller')
const SettingsController = () => import('#controllers/settings_controller')
const PasswordResetsController = () => import('#controllers/password_resets_controller')
const RetweetsController = () => import('#controllers/retweets_controller')
const SearchesController = () => import('#controllers/searches_controller')
const BlocksController = () => import('#controllers/blocks_controller')
const FollowRequestsController = () => import('#controllers/follow_requests_controller')
const GroksController = () => import('#controllers/groks_controller')


router.get('/', async ({ view, auth, response }) => {
  if (await auth.check()) {
    return response.redirect().toPath('/home')
  }
  return view.render('pages/welcome')
}).as('home.guest')

router.get('/verify-email/:token', [AuthController, 'verifyEmail']).as('auth.verify_email')

router.group(() => {
  router.get('/forgot-password', [PasswordResetsController, 'showLinkRequest']).as('password.request')
  router.post('/forgot-password', [PasswordResetsController, 'sendLink']).as('password.email')
  router.get('/reset-password/:token', [PasswordResetsController, 'showReset']).as('password.reset')
  router.post('/reset-password', [PasswordResetsController, 'store']).as('password.update')
})


router.post('/register', [AuthController, 'storeRegister']).as('auth.register')
router.post('/login', [AuthController, 'storeLogin']).as('auth.login')


router
  .group(() => {

    router.get('/home', [HomeController, 'index']).as('home.user')
    router.get('/search', [SearchesController, 'handle']).as('search.handle')

    router.post('/grok/improve', [GroksController, 'improve']).as('grok.improve')
    
    router.post('/logout', [AuthController, 'logout']).as('auth.logout')
    
    router.group(() => {
      router.get('/profile', [SettingsController, 'showProfile']).as('settings.profile')
      router.post('/profile', [SettingsController, 'updateProfile']).as('settings.updateProfile')
      router.post('/password', [SettingsController, 'updatePassword']).as('settings.updatePassword')
    }).prefix('/settings')

    router.group(() => {
      router.post('/', [TweetsController, 'store']).as('tweets.store')
      router.get('/:id', [TweetsController, 'show']).as('tweets.show')
      router.post('/:id/like', [TweetsController, 'like']).as('likes.handle')
      router.post('/:id/reply', [TweetsController, 'reply']).as('tweets.reply')
      router.post('/:id/retweet', [RetweetsController, 'handle']).as('retweets.handle')
      router.post('/:id/delete', [TweetsController, 'destroy']).as('tweets.destroy')
    }).prefix('/tweets')

    router.group(() => {
      router.post('/:id/follow', [FollowsController, 'handle']).as('follows.handle')
      router.post('/:id/block', [BlocksController, 'handle']).as('blocks.handle')
    }).prefix('/users')


    router.get('/:username/following', [ProfilesController, 'following']).as('profiles.following')
    router.get('/:username/followers', [ProfilesController, 'followers']).as('profiles.followers')

    router.get('/:username', [ProfilesController, 'show']).as('profiles.show')

    router.group(() => {
    router.get('/', [FollowRequestsController, 'index']).as('follow_requests.index')
    router.post('/:userId/accept', [FollowRequestsController, 'accept']).as('follow_requests.accept')
    router.post('/:userId/refuse', [FollowRequestsController, 'refuse']).as('follow_requests.refuse')
    }).prefix('/follow-requests')

  })
  .use(middleware.auth())