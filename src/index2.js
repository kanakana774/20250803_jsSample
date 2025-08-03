// JavaScript (`index.js`)

// HTML要素を取得
const inputElement = document.getElementById("add-text");
const uncompletedList = document.getElementById("uncompleted-list");
const completedList = document.getElementById("completed-list");
const addButton = document.getElementById("add-button");

// 未完了リストに追加するTODOを作成する関数
const createUncompletedTodo = (todo) => {
  const li = document.createElement("li");

  const div = document.createElement("div");
  div.className = "todo";

  const p = document.createElement("p");
  p.className = "margin-3px";
  p.textContent = todo; // innerTextではなくtextContentを使用

  // 完了ボタンを作成
  const createCompletedButton = () => {
    const completedButton = document.createElement("button");
    completedButton.innerText = "完了";
    completedButton.className = "margin-3px";
    completedButton.addEventListener("click", () => {
      // 親のliタグを取得
      const moveTarget = completedButton.closest("li");
      // 未完了リストから削除
      uncompletedList.removeChild(moveTarget);

      // ボタンを削除
      completedButton.remove();
      moveTarget.querySelector(".delete-button").remove();

      // 戻すボタンを追加
      const backButton = createBackButton(moveTarget);
      moveTarget.firstElementChild.appendChild(backButton);

      // 完了リストに追加
      completedList.appendChild(moveTarget);
    });
    return completedButton;
  };

  // 削除ボタンを作成
  const createDeleteButton = () => {
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "削除";
    deleteButton.className = "margin-3px delete-button";
    deleteButton.addEventListener("click", () => {
      const deleteTarget = deleteButton.closest("li");
      uncompletedList.removeChild(deleteTarget);
    });
    return deleteButton;
  };

  // 戻すボタンを作成
  const createBackButton = (liElement) => {
    const backButton = document.createElement("button");
    backButton.innerText = "戻す";
    backButton.className = "margin-3px";
    backButton.addEventListener("click", () => {
      // TODOテキストを取得
      const todoText = liElement.querySelector("p").textContent;
      // 未完了リストにTODOを追加
      createUncompletedTodo(todoText);
      // 完了リストから削除
      completedList.removeChild(liElement);
    });
    return backButton;
  };

  const completedButton = createCompletedButton();
  const deleteButton = createDeleteButton();

  li.appendChild(div);
  div.appendChild(p);
  div.appendChild(completedButton);
  div.appendChild(deleteButton);

  uncompletedList.appendChild(li);
};

// 追加ボタンが押された時の処理
const onClickAdd = () => {
  const inputText = inputElement.value;
  if (inputText === "") return; // 空欄の場合は何もしない

  inputElement.value = "";
  createUncompletedTodo(inputText);
};

// イベントリスナーの設定
addButton.addEventListener("click", onClickAdd);
