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

$(function () {
  const $list = $("#ft_list");
  const todos = loadTodos();

  function syncCookie() {
    const current = $list.children().map(function () {
      return $(this).text();
    }).get();
    saveTodos(current);
  }

  function createTodoElement(text) {
    const $item = $("<div>")
      .addClass("todo-item")
      .text(text)
      .on("click", function () {
        if (confirm("Do you want to remove this to-do item?")) {
          $(this).remove();
          syncCookie();
        }
      });
    return $item;
  }

  todos.forEach(function (text) {
    $list.append(createTodoElement(text));
  });

  $("#new-btn").on("click", function () {
    const input = prompt("Enter a new TO DO:");
    if (input === null) {
      return;
    }
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    $list.prepend(createTodoElement(trimmed));
    syncCookie();
  });
});
