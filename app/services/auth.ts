import { HttpContext } from '@adonisjs/core/http'
export const auth = HttpContext.getOrFail()!.auth