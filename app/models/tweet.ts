import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'

export default class Tweet extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare content: string | null

  @column()
  declare mediaUrl: string | null

  @column()
  declare userId: number

  @column()
  declare parentTweetId: number | null

  @column()
  declare originalTweetId: number | null

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'likes',
    pivotForeignKey: 'tweet_id',
    pivotRelatedForeignKey: 'user_id',
  })
  declare likedBy: ManyToMany<typeof User>

  @belongsTo(() => Tweet, {
    foreignKey: 'parentTweetId',
  })
  declare parentTweet: BelongsTo<typeof Tweet>

  @hasMany(() => Tweet, {
    foreignKey: 'parentTweetId',
  })
  declare replies: HasMany<typeof Tweet>

  @belongsTo(() => Tweet, {
    foreignKey: 'originalTweetId',
  })
  declare originalTweet: BelongsTo<typeof Tweet>

  @hasMany(() => Tweet, {
    foreignKey: 'originalTweetId',
  })
  declare retweets: HasMany<typeof Tweet>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}