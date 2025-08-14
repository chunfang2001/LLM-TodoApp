import prisma from "../prisma";

const addTodo = async (task) => {
  return await prisma.todo.create({
    data: {
      task: task
    },
  });
};

const getAllTodo = async () => {
  return await prisma.todo.findMany({})
};


export {addTodo, getAllTodo}
