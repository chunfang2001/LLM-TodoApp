import openai from "@/lib/openai";
import openaiToolList from "@/lib/tool";
import { addTodo, getAllTodo } from "@/lib/utils/todoTool";

export default async function handler(req, res) {
  if (req.method == "POST") {
    const { inputPrompt } = await req.body;

    const systemPrompt = {
      role: "system",
      content:
        "You are a helpful assistant. Try to answer the question less than 20 words",
    };
    const consumePrompt = [systemPrompt, ...inputPrompt];

    let completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: consumePrompt,
      tools: openaiToolList,
    });

    let result = completion.choices[0];

    if (result.finish_reason === "tool_calls") {
      const tool = result.message.tool_calls[0];

      let promptResult;

      if (tool.function.name === "addTodo") {
        const args = JSON.parse(tool.function.arguments);
        promptResult = await addTodo(args.task);
      } else if (tool.function.name === "getAllTodo") {
        promptResult = await getAllTodo();
      }

      consumePrompt.push(result.message);
      consumePrompt.push({
        role: "tool",
        tool_call_id: tool.id, // must match exactly
        content: JSON.stringify(promptResult),
      });

      completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: consumePrompt,
        tools: openaiToolList,
      });
      result = completion.choices[0];
    }

    const reply = result.message;

    return res.status(200).json({ role: reply.role, reply: reply.content });
  }

  return res.status(200).json({ reply: `Error` });
}
