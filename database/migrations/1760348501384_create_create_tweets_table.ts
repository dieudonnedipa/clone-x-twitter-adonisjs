import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tweets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.text('content').notNullable()

      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      
      table.integer('parent_tweet_id').unsigned().references('id').inTable('tweets').onDelete('SET NULL').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}