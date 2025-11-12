import vine from '@vinejs/vine'

export const tweetValidator = vine.compile(
  vine.object({
    content: vine.string().minLength(1).maxLength(280),

    media: vine
      .file({
        size: '5mb',
        extnames: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
      })
      .optional(),
  })
)