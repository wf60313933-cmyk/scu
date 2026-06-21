// ====== 1. 初始問候與變數設定 (結合 5/21, 5/28 課程) ======
let visitorName = prompt("你好，我是虛擬 AI 助理，請問我該怎麼稱呼您？");

// 判斷如果沒有輸入，給予預設值
if (visitorName === "" || visitorName === null) {
  visitorName = "訪客";
}

// 彈出歡迎視窗
window.alert(`Hello ${visitorName}，歡迎來到我的期末整合網站！`);

// 動態替換網頁上的文字 (DOM 操作)
document.getElementById("main-logo").innerText = `${visitorName}'s AI Space`;
document.getElementById("hero-title").innerHTML = `我的未來，由<span class="highlight">${visitorName}</span>主宰`;


// ====== 2. 按鈕變換顏色功能 ======
function changeColor() {
  const highlightText = document.querySelector(".highlight");
  if (highlightText.style.color === "rgb(244, 63, 94)" || highlightText.style.color === "red") {
    highlightText.style.color = "#38bdf8"; // 改回藍綠色
  } else {
    highlightText.style.color = "#f43f5e"; // 改成紅色
  }
}


// ====== 3. 額外加分功能：待辦事項資料持久化 (LocalStorage) ======
// 從 LocalStorage 讀取資料，如果沒有就預設為空陣列
let todos = JSON.parse(localStorage.getItem("ai_todos")) || [];

// 網頁載入時，把儲存的代辦事項畫到畫面上
renderTodos();

// 將待辦清單寫入 LocalStorage 的函式
function saveTodos() {
  localStorage.setItem("ai_todos", JSON.stringify(todos));
}


// ====== 4. AI 指令辨識與連動 (期末考 80-90 分的核心關鍵) ======
function handleAICommand() {
  const inputField = document.getElementById("ai-input");
  const chatLog = document.getElementById("chat-log");
  const command = inputField.value.trim();

  if (command === "") return;

  // 1. 將使用者的話加到聊天視窗
  chatLog.innerHTML += `<div class="msg user-msg">${command}</div>`;

  // 2. AI 邏輯判斷 (if...else)
  let botReply = "";

  if (command.includes("你好") || command.toUpperCase().includes("HELLO")) {
    botReply = `你好呀，${visitorName}！你可以隨時吩咐我，例如輸入「提醒我...」`;
  } 
  else if (command.includes("學校") || command.includes("東吳")) {
    botReply = `這是在東吳大學基礎網頁設計課製作的網站，很棒對吧！`;
  }
  // 🚀 高分關鍵：偵測到「提醒我」或「待辦」，自動連動待辦事項功能
  else if (command.includes("提醒我") || command.includes("待辦")) {
    // 擷取關鍵字後面的事項內容
    let taskContent = command.replace("提醒我", "").replace("待辦", "").trim();
    if (taskContent === "") taskContent = "未命名的任務";
    
    // 將新任務加入陣列
    todos.push({ text: taskContent, completed: false, id: Date.now() });
    saveTodos();  // 存檔
    renderTodos();// 重新渲染畫面
    
    botReply = `✅ 沒問題！已自動幫您把「<strong>${taskContent}</strong>」加入右側的待辦清單中了。`;
  } 
  else {
    botReply = `我收到你的訊息：「${command}」，但我還在學習中。如果想記事情，請加上「提醒我」關鍵字喔！`;
  }

  // 3. 將 AI 的回覆加入聊天視窗
  setTimeout(() => {
    chatLog.innerHTML += `<div class="msg bot-msg">${botReply}</div>`;
    // 讓滾動條自動滾到最底下
    chatLog.scrollTop = chatLog.scrollHeight;
  }, 500); // 假裝思考 0.5 秒

  // 清空輸入框
  inputField.value = "";
}

// 監聽 Enter 鍵發送訊息
document.getElementById("ai-input").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    handleAICommand();
  }
});


// ====== 5. 待辦事項畫面渲染與操作功能 ======
function renderTodos() {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = ""; // 先清空目前的列表

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${todo.text}</span>`;
    
    // 判斷是否已完成
    if (todo.completed) {
      li.classList.add("completed");
    }

    // 單擊：切換完成狀態
    li.onclick = function () {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    };

    // 雙擊：刪除該事項
    li.ondblclick = function () {
      todos = todos.filter(t => t.id !== todo.id); // 過濾掉被點擊的這筆
      saveTodos();
      renderTodos();
    };

    todoList.appendChild(li);
  });
}

// 清空全部按鈕功能
function clearAllTodos() {
  if (confirm("確定要清空所有待辦事項嗎？")) {
    todos = [];
    saveTodos();
    renderTodos();
  }
}