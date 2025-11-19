export default class Todo {
  constructor(data, templateSelector) {
    this._name = data.name;
    this._date = data.date;
    this._id = data.id;
    this._templateSelector = templateSelector;
  }

  _getTemplate() {
    const template = document
      .querySelector(this._templateSelector)
      .content.querySelector(".todo")
      .cloneNode(true);

    return template;
  }

  _setEventListeners() {
    this._checkbox.addEventListener("change", () => {
      this._checkbox.checked
        ? this._element.classList.add("todo_completed")
        : this._element.classList.remove("todo_completed");
    });

    this._deleteBtn.addEventListener("click", () => {
      this._element.remove();
      this._element = null;
    });
  }

  getView() {
    this._element = this._getTemplate();

    this._nameElement = this._element.querySelector(".todo__name");
    this._dateElement = this._element.querySelector(".todo__date");
    this._checkbox = this._element.querySelector(".todo__completed");
    this._deleteBtn = this._element.querySelector(".todo__delete-btn");

   
    this._nameElement.textContent = this._name;
    this._dateElement.textContent = this._date;

    
    const checkboxId = `todo-checkbox-${this._id}`;
    this._checkbox.id = checkboxId;

    const label = this._element.querySelector(".todo__label");
    label.setAttribute("for", checkboxId);

    
    this._setEventListeners();

    return this._element;
  }
}
