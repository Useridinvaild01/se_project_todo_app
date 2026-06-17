import FormValidator from "./components/FormValidator.js";
import Todo from "./components/Todo.js";
import Section from "./components/Section.js";
import PopupWithForm from "./components/PopupWithForm.js";
import TodoCounter from "./components/TodoCounter.js";

import {
  initialTodos,
  validationConfig,
  todoTemplateSelector,
} from "./utils/constants.js";

const addTodoButton = document.querySelector(".button_action_add");

const todoCounter = new TodoCounter(initialTodos, ".counter__text");

function renderTodo(item) {
  const todo = new Todo(
    item,
    todoTemplateSelector,

    (isChecked) => {
      todoCounter.updateCompleted(isChecked);
    },

    (wasChecked) => {
      if (wasChecked) {
        todoCounter.updateCompleted(false);
      }
      todoCounter.updateTotal(false);
    }
  );
}
