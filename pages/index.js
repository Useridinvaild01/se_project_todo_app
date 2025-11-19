import FormValidator from "./components/FormValidator.js";
import Todo from "./components/Todo.js";

const initialTodos = [
  {
    id: "7cec7373-681b-49d9-b065-021d61a69d03",
    name: "Read the sprint's theory",
    completed: true,
    date: new Date(),
  },
  {
    id: "a7bfd5ef-37cc-4fa6-89f2-cac098a8aeba",
    name: "Read project instructions",
    completed: false,
    date: new Date(),
  },
  {
    id: "aa486839-63ab-437f-b8a2-29ab217dff4f",
    name: "Complete project",
    completed: false,
    date: new Date(),
  },
];


const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  errorClass: "popup__error_visible",
  inputErrorClass: "popup__input_type_error",
  inactiveButtonClass: "button_disabled",
};


const addTodoButton = document.querySelector(".button_action_add");
const addTodoPopup = document.querySelector("#add-todo-popup");
const addTodoForm = addTodoPopup.querySelector(".popup__form");
const addTodoCloseBtn = addTodoPopup.querySelector(".popup__close");
const todosList = document.querySelector(".todos__list");
const todoTemplate = document.querySelector("#todo-template");


const openModal = (modal) => modal.classList.add("popup_visible");
const closeModal = (modal) => modal.classList.remove("popup_visible");


function renderTodo(todoData) {
  const todo = new Todo(todoData, todoTemplate);
  const todoEl = todo.getView();
  todosList.append(todoEl);
}


const addTodoValidator = new FormValidator(validationConfig, addTodoForm);
addTodoValidator.enableValidation();


addTodoButton.addEventListener("click", () => {
  addTodoForm.reset();     
  addTodoValidator.resetValidation(); 
  openModal(addTodoPopup);
});

addTodoCloseBtn.addEventListener("click", () => {
  closeModal(addTodoPopup);
});


addTodoForm.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const name = evt.target.name.value;
  const dateInput = evt.target.date.value;

  const date = new Date(dateInput);
  date.setMinutes(date.getMinutes() + date.getTimezoneOffset());

  
  const id = crypto.randomUUID();

  const newTodo = {
    id,
    name,
    date,
    completed: false,
  };

  renderTodo(newTodo);

  addTodoValidator.resetValidation(); // clear form state
  closeModal(addTodoPopup);
});


initialTodos.forEach((item) => {
  renderTodo(item);
});
