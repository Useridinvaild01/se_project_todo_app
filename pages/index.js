import FormValidator from "../components/FormValidator.js";
import Todo from "../components/Todo.js";
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import TodoCounter from "../components/TodoCounter.js";

import {
  initialTodos,
  validationConfig,
  todoTemplateSelector,
} from "../utils/constants.js";


const addTodoButton = document.querySelector(".button_action_add");


const todoCounter = new TodoCounter(initialTodos, ".todos__counter");

function renderTodo(item) {
  const todo = new Todo(item, todoTemplateSelector);

  const todoElement = todo.getView();


  todoElement
    .querySelector(".todo__completed")
    .addEventListener("change", (evt) => {
      todoCounter.updateCompleted(evt.target.checked);
    });

 
  todoElement
    .querySelector(".todo__delete-btn")
    .addEventListener("click", () => {
      if (
        todoElement
          .querySelector(".todo__completed")
          .checked
      ) {
        todoCounter.updateCompleted(false);
      }
      todoCounter.updateTotal(false);
    });

  
  todoListSection.addItem(todoElement);
}


const todoListSection = new Section({
  items: initialTodos,
  renderer: renderTodo,
  containerSelector: ".todos__list",
});


todoListSection.renderItems();


const addTodoForm = document.forms["add-todo-form"];
const addTodoValidator = new FormValidator(validationConfig, addTodoForm);
addTodoValidator.enableValidation();

const addTodoPopup = new PopupWithForm("#add-todo-popup", (formData) => {
  const dateInput = formData.date;
  let date = "";

  if (dateInput) {
    date = new Date(dateInput);
    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
  }

  const newTodo = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: formData.name.trim(),
    date,
    completed: false,
  };

  
  renderTodo(newTodo);

  
  todoCounter.updateTotal(true);

  addTodoPopup.close();
});


addTodoPopup.setEventListeners();


addTodoButton.addEventListener("click", () => {
  addTodoPopup.open();
});
