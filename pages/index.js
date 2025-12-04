import FormValidator from "../components/FormValidator.js";
import Todo from "../components/Todo.js";
import {
  initialTodos,
  validationConfig,
  todoTemplateSelector,
} from "../utils/constants.js";


const addTodoButton = document.querySelector(".button_action_add");
const addTodoPopup = document.querySelector("#add-todo-popup");
const addTodoForm = document.forms["add-todo-form"];
const addTodoCloseBtn = addTodoPopup.querySelector(".popup__close");
const todosList = document.querySelector(".todos__list");


const openModal = (modal) => modal.classList.add("popup_visible");
const closeModal = (modal) => modal.classList.remove("popup_visible");


function renderTodo(todoData) {
  const todo = new Todo(todoData, todoTemplateSelector);
  const todoEl = todo.getView();
  todosList.append(todoEl);
}


const addTodoValidator = new FormValidator(validationConfig, addTodoForm);
addTodoValidator.enableValidation();


addTodoButton.addEventListener("click", () => {
  openModal(addTodoPopup);
});


addTodoCloseBtn.addEventListener("click", () => {
  closeModal(addTodoPopup);
});


addTodoPopup.addEventListener("mousedown", (evt) => {
  if (evt.target === addTodoPopup) closeModal(addTodoPopup);
});


addTodoForm.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const name = evt.target.name.value.trim();
  const dateInput = evt.target.date.value;

  let date = "";
  if (dateInput) {
    date = new Date(dateInput);
    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
  }

  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const newTodo = {
    id,
    name,
    date,
    completed: false,
  };

  renderTodo(newTodo);

  addTodoValidator.resetValidation();
  addTodoForm.reset();
  closeModal(addTodoPopup);
});


initialTodos.forEach((item) => {
  renderTodo(item);
});
