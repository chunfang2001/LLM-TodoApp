export default [
  {
    type: "function",
    function: {
      name: "addTodo",
      description: "Add Todo with the task description",
      parameters: {
        type: "object",
        properties: {
          task: { type: "string" },
        },
        required: ["task"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getAllTodo",
      description: "find all todo record",
    },
  },
];
