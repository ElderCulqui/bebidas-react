import openrouter from "../lib/ai"
import { streamText } from "ai"

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openrouter('deepseek/deepseek-chat-v3.1:free'),
            prompt,
            system: 'Eres un experto en coctelería. Genera una receta de cóctel en español basada en la siguiente descripción. La receta debe incluir el nombre del cóctel, los ingredientes necesarios y las instrucciones para prepararlo. Sé creativo y asegúrate de que la receta sea fácil de seguir. Aquí está la descripción: ' + prompt,
        })

        return result.textStream
    }
}