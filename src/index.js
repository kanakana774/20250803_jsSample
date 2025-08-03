const onClickAdd = () => {
  const inputText = document.getElementById("add-text").value;
  document.getElementById("add-text").value = "";

  createUncompletedTodo(inputText);
};

const createUncompletedTodo = (todo) => {
  const li = document.createElement("li");
  const div = document.createElement("div");
  div.className = "todo";
  const p = document.createElement("p");
  p.className = "margin-3px";
  p.innerText = todo;

  const completedButton = document.createElement("button");
  completedButton.innerText = "完了";
  completedButton.className = "margin-3px";
  completedButton.addEventListener("click", () => {
    // closestで一番近くの親要素を取得
    const moveTarget = completedButton.closest("li");
    // 次の要素を削除（削除ボタン
    completedButton.nextElementSibling.remove();
    // 自分を削除（完了ボタン
    completedButton.remove();

    // 戻すボタンを追加
    const backButton = document.createElement("button");
    backButton.innerText = "戻す";
    backButton.addEventListener("click", () => {
      const todo = backButton.previousElementSibling.innerText;
      createUncompletedTodo(todo);
      backButton.closest("li").remove();
    });
    moveTarget.firstElementChild.appendChild(backButton);

    // 移動
    document.getElementById("completed-list").appendChild(moveTarget);
  });

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "削除";
  deleteButton.className = "margin-3px";
  deleteButton.addEventListener("click", () => {
    const deleeteTarget = deleteButton.closest("li");
    document.getElementById("uncompleted-list").removeChild(deleeteTarget);
  });

  li.appendChild(div);
  div.appendChild(p);
  div.appendChild(completedButton);
  div.appendChild(deleteButton);

  document.getElementById("uncompleted-list").appendChild(li);
};

document.getElementById("add-button").addEventListener("click", onClickAdd);
