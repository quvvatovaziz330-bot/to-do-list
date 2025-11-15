const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const toggleBtn = document.getElementById("modet");
const body = document.body;


function addItem() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const actions = document.createElement("div");
  actions.className = "action-group";

  const editt = document.createElement("button");
  editt.textContent = "edit";
  editt.className = "edit-btn";
  editt.onclick = () => editItem(li, span, editt, dell);

  const dell = document.createElement("button");
  dell.textContent = "delete";
  dell.className = "del-btn";
  dell.onclick = () => li.remove();

  actions.appendChild(editt);
  actions.appendChild(dell);

  li.appendChild(span);
  li.appendChild(actions);

  list.appendChild(li);

  input.value = "";
  input.focus();
}


function editItem(li, span, editBtn, delBtn) {
  const oldText = span.textContent;

  const editInput = document.createElement("input");
  editInput.value = oldText;
  editInput.style.flex = "1";

  const savee = document.createElement("button");
  savee.textContent = "save";
  savee.className = "save-btn";

  const cancell = document.createElement("button");
  cancell.textContent = "cancel";
  cancell.className = "cancel-btn";

  const newActions = document.createElement("div");
  newActions.className = "action-group";
  newActions.appendChild(savee);
  newActions.appendChild(cancell);

  li.innerHTML = "";
  li.appendChild(editInput);
  li.appendChild(newActions);

  saveBtn.onclick = () => {
    const newText = editInput.value.trim();
    if (!newText) return;

    span.textContent = newText;

    li.innerHTML = "";
    li.appendChild(span);
    li.appendChild(newActions);

    newActions.innerHTML = "";
    newActions.appendChild(editt);
    newActions.appendChild(dell);
  };

  cancell.onclick = () => {
    li.innerHTML = "";
    li.appendChild(span);
    li.appendChild(newActions);

    newActions.innerHTML = "";
    newActions.appendChild(editt);
    newActions.appendChild(dell);
  };
}


input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addItem();
  }
});

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  toggleBtn.textContent =
    body.classList.contains("dark-mode") ? "Oq" : "Dark";
});


addBtn.addEventListener("click", addItem);
