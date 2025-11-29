export default class Todo {
  constructor(data, templateSelector) {
    this._name = data.name;
    this._date = data.date;
    this._id = data.id;
    this._templateSelector = templateSelector;
  }

  _getTemplate() {
    return document
      .querySelector(this._templateSelector)
      .content.querySelector(".todo")
      .cloneNode(true);
  }

 
  _formatDate(date) {
    if (!date) return ""; // empty if optional date not provided

    const d = new Date(date);

    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const year = d.getFullYear();

    return `${month}/${day}/${year}`;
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
    this._dateElement.textContent = this._formatDate(this._date);

   
    const checkboxId = `todo-checkbox-${this._id}`;
    this._checkbox.id = checkboxId;
    this._element.querySelector(".todo__label").setAttribute("for", checkboxId);

    this._setEventListeners();

    return this._element;
  }
}
