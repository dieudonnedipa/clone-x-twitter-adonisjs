import env from '#start/env'
import { HttpContext } from '@adonisjs/core/http'
import { GoogleGenerativeAI } from '@google/generative-ai'

export default class GroksController {
  
  async improve({ request, response }: HttpContext) {
    const { text } = request.only(['text'])

    if (!text || text.trim() === '') {
      return response.badRequest({ error: 'Le texte ne peut pas être vide.' })
    }

    try {
      const genAI = new GoogleGenerativeAI(env.get('GEMINI_API_KEY'))
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

      const prompt = `
        Tu es un assistant expert en réseaux sociaux.
        Reformule et améliore ce brouillon de tweet pour le rendre plus clair, plus percutant et plus engageant.
        Corrige les fautes d'orthographe et de grammaire.
        Garde un ton naturel et concis.
        Ne réponds QUE par le tweet amélioré, sans ajouter de texte ou d'explications avant ou après.
        Voici le brouillon : "${text}"
      `

      const result = await model.generateContent(prompt)
      const improvedText = result.response.text()

      return response.ok({ improvedText })

    } catch (error) {
      console.error("Erreur de l'API Gemini:", error)
      return response.internalServerError({ error: "Une erreur s'est produite lors de l'amélioration du texte." })
    }
  }
}