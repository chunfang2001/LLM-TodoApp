import openai from '@/lib/openai'

export async function POST(req) {
  const { prompt } = await req.json()

  console.log(prompt);

//   const completion = await openai.chat.completions.create({
//     model: 'gpt-4o-mini',
//     messages: [
//       { role: 'system', content: 'You are a helpful assistant.' },
//       { role: 'user', content: prompt }
//     ]
//   })

 completion.choices[0].message

  return new Response(JSON.stringify({ result: "Hello"}), {
    headers: { 'Content-Type': 'application/json' }
  })
}
