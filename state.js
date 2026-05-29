// state.js
// Модуль для роботи із даними (станом) додатка

let todos = [
  { id: 1, text: 'Вивчити HTML', completed: true },
  { id: 2, text: 'Вивчити CSS', completed: true },
  { id: 3, text: 'Вивчити JavaScript', completed: false }
];

/**
 * Отримати поточний список справ
 * @returns {Array} Масив задач
 */
export function getTodos() {
  return todos;
}

/**
 * Додати нову задачу в масив
 * @param {string} text Текст завдання
 * @returns {Object} Створений об'єкт завдання
 */
export function addTodo(text) {
  const newTodoItem = {
    id: Date.now(),
    text: text.trim(),
    completed: false
  };
  todos.push(newTodoItem);
  return newTodoItem;
}

/**
 * Перемкнути статус виконання завдання
 * @param {number|string} id ID завдання
 * @returns {Object|undefined} Змінене завдання
 */
export function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
  }
  return todo;
}

/**
 * Видалити завдання з масиву за його ID
 * @param {number|string} id ID завдання
 */
export function deleteTodoFromState(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
  }
}

/**
 * Розрахувати кількість загальних та незроблених задач
 * @returns {Object} { total, unchecked }
 */
export function getCounts() {
  const total = todos.length;
  const unchecked = todos.filter(t => !t.completed).length;
  return { total, unchecked };
}
