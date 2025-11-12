import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'follows'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.enum('status', ['pending', 'accepted'])
        .notNullable()
        .defaultTo('accepted')
        .after('following_id')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('status')
    })
  }
}