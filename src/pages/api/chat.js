import openai from "@/lib/openai";

export default async function handler(req, res) {
  if (req.method == "POST") {
    const { inputPrompt } = await req.body;

    const systemPrompt =  { role: 'system', content: 'You are a helpful assistant. Try to answer the question less than 20 words' }
    const consumePrompt = [
        systemPrompt,
        ...inputPrompt
    ]
    
     const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: consumePrompt
    })

    const reply = completion.choices[0].message

    return res.status(200).json({ role: reply.role, reply: reply.content });
  }

  return res.status(200).json({ reply: `Error` });
}
