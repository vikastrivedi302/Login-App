const BASE_URL = "http://localhost:3000";

// LOGIN
export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/users?email=${email}&password=${password}`);
  return await res.json();
};

// REGISTER
export const registerUser = async (name, email, password) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  return await res.json();
};

// GET TODOS
export const getTodos = async (userId) => {
  const res = await fetch(`${BASE_URL}/todos?userId=${userId}`);
  return await res.json();
};

// ADD TODO
export const addTodo = async (task, userId) => {
  await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task, userId })
  });
};

// UPDATE TODO
export const updateTodo = async (id, newTask, userId) => {
  await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, task: newTask, userId })
  });
};

// DELETE TODO
export const deleteTodo = async (id) => {
  await fetch(`${BASE_URL}/todos/${id}`, {
    method: "DELETE"
  });
};
