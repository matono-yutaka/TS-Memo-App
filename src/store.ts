// 型専用インポート（コンパイル後は削除される）
import type { Memo } from "./types.js";
// memosをMemo型配列で定義,型にも[]必要
// このアプリでのstateの役割
export const memos: Memo[] = [];

// 新規メモ追加
export function addMemo(title: string, content: string): Memo {
  const newMemo: Memo = {
    id: Date.now(),
    title, // 「title: title」の省略
    content,
    createdAt: new Date(),
  };

  memos.push(newMemo);
  saveMemos();
  // 作成したメモを外に渡す
  return newMemo;
}

// メモ削除処理、voidは戻り値なし
export function deleteMemo(id: number): void {
  const index = memos.findIndex((memo) => memo.id === id);// 条件(id)で探してインデックスを返す
  // -1=存在しない,if()がないとspliceの引数に-1が入る
  if (index !== -1) {
    memos.splice(index, 1);
    saveMemos();
  }
}

// 保存処理
export function saveMemos(): void {
  // ローカルストレージに保存するには文字列変換が必要
  localStorage.setItem("memos", JSON.stringify(memos));
}

// ロード処理
export function loadMemos(): void {
  const data = localStorage.getItem("memos");
  // データがなければ処理終了
  if (!data) return;
  // JSON文字列をMemo[]型のオブジェクトに変換
  const parsed = JSON.parse(data) as Memo[];
  // JSON.parseではDate型は復元できない
  for (const memo of parsed) {
    memo.createdAt = new Date(memo.createdAt);
    if (memo.updatedAt) {
      memo.updatedAt = new Date(memo.updatedAt);
    }
  }
  // データが残っていると重複するので削除
  memos.length = 0;
  // 配列を展開して追加（配列のネスト防止）
  memos.push(...parsed);
}

// メモ更新処理(id以外はオプショナル)
export function updateMemo(id: number, data: Partial<Memo>): void {
  const memo = memos.find((m) => m.id === id);
  // 更新対象のメモがなければ処理終了
  if (!memo) return;
  // データを上書き
  Object.assign(memo, data);
  // 更新対象のメモに更新日時追加
  memo.updatedAt = new Date();

  saveMemos();
}
