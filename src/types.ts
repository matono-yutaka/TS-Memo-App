// 型定義（オブジェクト型）
export interface Memo {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;// 更新時のみ必要なためオプショナル
}
