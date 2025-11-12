import { DateTime } from 'luxon'
import { BaseModel, column, beforeSave, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import hash from '@adonisjs/core/services/hash'
import Tweet from '#models/tweet'
import type { HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare username: string

  @column()
  declare bio: string | null

  @column({ columnName: 'avatar_url' })
  declare avatarUrl: string | null

  @column({ columnName: 'is_private' })
  declare isPrivate: boolean

  @column({ columnName: 'is_verified' })
  declare isVerified: boolean

  @column({ serializeAs: null, columnName: 'verification_token' })
  declare verificationToken: string | null

  @column({ serializeAs: null, columnName: 'reset_password_token' })
  declare resetPasswordToken: string | null

  @hasMany(() => Tweet)
  declare tweets: HasMany<typeof Tweet>

  @manyToMany(() => User, {
    pivotTable: 'follows',
    pivotForeignKey: 'follower_id',
    pivotRelatedForeignKey: 'following_id',
    onQuery: (query) => {
      query.where('status', 'accepted')
    }
  })
  declare following: ManyToMany<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'follows',
    pivotForeignKey: 'following_id',
    pivotRelatedForeignKey: 'follower_id',
    onQuery: (query) => {
      query.where('status', 'accepted')
    }
  })
  declare followers: ManyToMany<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'follows',
    pivotForeignKey: 'following_id',
    pivotRelatedForeignKey: 'follower_id',
    onQuery: (query) => {
      query.where('status', 'pending')
    }
  })
  declare followRequests: ManyToMany<typeof User>
  
  @manyToMany(() => User, {
    pivotTable: 'follows',
    pivotForeignKey: 'follower_id',
    pivotRelatedForeignKey: 'following_id',
    onQuery: (query) => {
      query.where('status', 'pending')
    }
  })
  declare pendingFollows: ManyToMany<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'blocks',
    pivotForeignKey: 'blocker_id',
    pivotRelatedForeignKey: 'blocked_id',
  })
  declare blocking: ManyToMany<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'blocks',
    pivotForeignKey: 'blocked_id',
    pivotRelatedForeignKey: 'blocker_id',
  })
  declare blockedBy: ManyToMany<typeof User>

  @manyToMany(() => Tweet, {
    pivotTable: 'likes',
    pivotForeignKey: 'user_id',
    pivotRelatedForeignKey: 'tweet_id',
  })
  declare likedTweets: ManyToMany<typeof Tweet>

  @column.dateTime({ autoCreate: true, columnName: 'created_at' })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, columnName: 'updated_at' })
  declare updatedAt: DateTime | null

  get atUsername() {
    return `@${this.username}`
  }

  @beforeSave()
  public static async hashPassword(user: User) {
    if (user.$dirty.password) {
      user.password = await hash.make(user.password)
    }
  }
}