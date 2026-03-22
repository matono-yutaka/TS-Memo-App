import type { Memo } from "./types.js";
export declare const memos: Memo[];
export declare function addMemo(title: string, content: string): Memo;
export declare function deleteMemo(id: number): void;
export declare function saveMemos(): void;
export declare function loadMemos(): void;
export declare function updateMemo(id: number, data: Partial<Memo>): void;
//# sourceMappingURL=store.d.ts.map