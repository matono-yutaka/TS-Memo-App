import { addMemo, memos, deleteMemo, loadMemos, updateMemo } from "./store.js";

// DOM取得（asで型を明示、実行時の型保証はないため注意）
const titleInput = document.getElementById("title") as HTMLInputElement;
const contentInput = document.getElementById("content") as HTMLTextAreaElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const sortSelect = document.getElementById("sortSelect") as HTMLSelectElement;
const modal = document.getElementById("modal") as HTMLDivElement;
const modalTitle = document.getElementById("modalTitle") as HTMLHeadingElement;
const modalText = document.getElementById("modalText") as HTMLParagraphElement;
const modalDate = document.getElementById("modalDate") as HTMLParagraphElement;
const modalUpdate = document.getElementById(
  "modalUpdate",
) as HTMLParagraphElement;
const closeModal = document.getElementById("closeModal") as HTMLButtonElement;

// 編集中メモid、編集中以外はnull
let editingMemoId: number | null = null;

loadMemos();
renderMemos();

// メモ一覧を画面に表示
function renderMemos() {
  // DOM取得(この関数内でのみ使用)
  const memoList = document.getElementById("memoList") as HTMLUListElement;
  // 表示をクリアにする
  memoList.innerHTML = "";
  // 検索ワードを小文字に統一
  const keyword = searchInput.value.toLowerCase();
  // フィルター処理（検索、並べ替え）
  const filteredMemos = memos
    .filter(
      (memo) =>
        memo.title.toLowerCase().includes(keyword) ||
        (memo.content ?? "").toLowerCase().includes(keyword),
    )
    .sort((a, b) => {
      if (sortSelect.value === "new") {
        return b.createdAt.getTime() - a.createdAt.getTime();
      } else {
        return a.createdAt.getTime() - b.createdAt.getTime();
      }
    });
  // メモ一覧のUI生成
  filteredMemos.forEach((memo) => {
    const li = document.createElement("li");
    // タイトル表示
    const title = document.createElement("span");
    title.textContent = memo.title;
    title.classList.add("memo-title");
    // 削除処理
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";
    deleteBtn.addEventListener("click", () => {
      if (editingMemoId === memo.id) {
        alert("編集中は削除できません");
        return;
      }
      deleteMemo(memo.id);
      renderMemos();
    });
    // 編集準備
    const editBtn = document.createElement("button");
    editBtn.textContent = "編集";
    editBtn.addEventListener("click", () => {
      titleInput.value = memo.title;
      contentInput.value = memo.content;
      editingMemoId = memo.id;
      addBtn.textContent = "更新";
      cancelBtn.style.display = "inline-block";
    });
    // 作成日時表示
    const date = document.createElement("small");
    date.textContent = memo.createdAt.toLocaleString(); // toLocaleString()を使用し読みやすくしている
    date.style.display = "block";
    date.style.color = "gray";
    date.style.fontSize = "12px";
    // モーダル処理
    title.addEventListener("click", () => {
      modalTitle.textContent = memo.title;
      modalText.textContent = memo.content || "（内容なし）";
      modalDate.textContent =
        "メモ作成日時：" + memo.createdAt.toLocaleString();
      modalUpdate.textContent = memo.updatedAt
        ? "更新日時：" + memo.updatedAt.toLocaleString()
        : "";
      // flexにすることでモーダルの位置を変更可
      modal.style.display = "flex";
    });

    li.appendChild(title);
    li.appendChild(date);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    memoList.appendChild(li);
  });
}

// メモ追加(更新)処理
addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  // タイトル未入力時、処理中断
  if (!title) {
    alert("タイトルを入力してください");
    return;
  }
  // 編集idの有無で分岐
  if (editingMemoId !== null) {
    updateMemo(editingMemoId, { title, content });
    editingMemoId = null;
    addBtn.textContent = "メモ追加";
    cancelBtn.style.display = "none";
  } else {
    addMemo(title, content);
  }
  // メモ追加(更新)後、空欄に戻す
  titleInput.value = "";
  contentInput.value = "";

  renderMemos();
});

// 編集キャンセル処理
cancelBtn.addEventListener("click", () => {
  // 編集状態を解除
  editingMemoId = null;
  // 入力欄をリセット
  titleInput.value = "";
  contentInput.value = "";
  // キャンセル後、表示を戻す
  addBtn.textContent = "メモ追加";
  cancelBtn.style.display = "none";
});

// 検索入力処理
searchInput.addEventListener("input", () => {
  renderMemos();
});

// 並べ替え処理
sortSelect.addEventListener("change", () => {
  renderMemos();
});

// モーダル解除処理（解除ボタン）
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// モーダル解除処理（モーダル外クリック）
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
