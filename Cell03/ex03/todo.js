const COOKIE_NAME = "ft_todos";

function saveTodos(todos) {
  const encoded = encodeURIComponent(JSON.stringify(todos));
  document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000; SameSite=Lax`;
}

function loadTodos() {
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (!target) {
    return [];
  }
  try {
    const rawValue = target.slice(COOKIE_NAME.length + 1);
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("ft_list");
  const newBtn = document.getElementById("new-btn");
  let todos = loadTodos();

  function syncCookie() {
    const current = Array.from(listEl.children).map((el) => el.textContent);
    saveTodos(current);
  }

  function createTodoElement(text) {
    const item = document.createElement("div");
    item.className = "todo-item";
    item.textContent = text;
    item.addEventListener("click", () => {
      if (confirm("Do you want to remove this to-do item?")) {
        item.remove();
        syncCookie();
      }
    });
    return item;
  }

  todos.forEach((text) => {
    listEl.appendChild(createTodoElement(text));
  });

  newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input === null) {
      return;
    }
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    const item = createTodoElement(trimmed);
    listEl.prepend(item);
    syncCookie();
  });
});
