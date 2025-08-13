import OpenAI from 'openai'

let openai

if (process.env.NODE_ENV === 'production') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  })
} else {
  if (!global.openai) {
    global.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  }
  openai = global.openai
}

export default openai
