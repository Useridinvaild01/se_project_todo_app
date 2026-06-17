export default class Todo {
  constructor(data, templateSelector, handleToggle, handleDelete) {
    this._name = data.name;
    this._date = data.date;
    this._id = data.id;
    this._checked = data.completed;

    this._templateSelector = templateSelector;

    this._handleToggle = handleToggle;
    this._handleDelete = handleDelete;
  }

  _getTemplate() {
    return document
      .querySelector(this._templateSelector)
      .content.querySelector(".todo")
      .cloneNode(true);
  }

  _formatDate(date) {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  _setEventListeners() {
    this._checkbox.addEventListener("change", () => {
      this._element.classList.toggle(
        "todo_completed",
        this._checkbox.checked
      );

      
      this._handleToggle(this._checkbox.checked);
    });

    this._deleteBtn.addEventListener("click", () => {
      this._element.remove();
      this._element = null;

  
      this._handleDelete(this._checkbox.checked);
    });
  }

  getView() {
    this._element = this._getTemplate();

    this._nameElement = this._element.querySelector(".todo__name");
    this._dateElement = this._element.querySelector(".todo__date");
    this._checkbox = this._element.querySelector(".todo__completed");
    this._deleteBtn = this._element.querySelector(".todo__delete-btn");

    this._nameElement.textContent = this._name;
    this._dateElement.textContent = this._formatDate(this._date);
    this._checkbox.checked = this._checked;

    if (this._checked) {
      this._element.classList.add("todo_completed");
    }

    const checkboxId = `todo-checkbox-${this._id}`;
    this._checkbox.id = checkboxId;
    this._element
      .querySelector(".todo__label")
      .setAttribute("for", checkboxId);

    this._setEventListeners();
    return this._element;
  }
}
