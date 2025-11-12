import vine from '@vinejs/vine'

export const settingsValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(2),
    bio: vine.string().trim().maxLength(160).nullable(),
    isPrivate: vine.boolean().optional(),
  })
)

export const passwordValidator = vine.compile(
  vine.object({
    current_password: vine.string(),
    password: vine
      .string()
      .minLength(8)
      .confirmed(),
  })
)