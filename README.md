# WAT Training

[Watlings](https://github.com/EmNudge/watlings) を終えた人向けの，WAT（WebAssembly Text Format）の演習集です．
WAT を使いこなすだけでなく，将来 Wasm ランタイムを自作するための計算モデルの理解も目指します．

## 学習の進め方

- **Stage 00 — Fundamentals**：基本命令，スタック，分岐，関数，グローバル，JavaScript との最初の連携（全10問＋JSの追加課題1問）．
- Stage 01 — Linear Memory：配列，ロード・ストア，メモリ操作（今後追加）．
- Stage 02 以降：アルゴリズム，データ構造，Host 連携，バイナリの理解（今後追加）．

### 問題ID

問題は **Stage番号-問題番号**（例：`00-01`）で管理します．Stage 01 の最初の問題は `01-01` です．WAT・テストのファイル名，テストの表示名と実行コマンドはこのIDに統一します．

### セットアップ

Node.js 20 以上と pnpm を使用します．

```sh
pnpm install
pnpm check            # すべての WAT が構文・型検証を通るか確認
pnpm test 00-01           # 01 のテストのみ実行
pnpm test 00-09           # 09 のテストのみ実行
pnpm test 00           # Stage 00 の全問題を実行
pnpm test              # すべてのテスト（未解答の課題は失敗して正常）
```

問題文は [stage00/README.md](stage00/README.md)，解答する WAT は `stage00/exercises/` にあります．
**未解答の初期コードは意図的に誤った値を返すため，テストは最初からすべて成功しません．**
`check` は「書式と Wasm の型検証」，`test` は「仕様を満たすか」の確認です．

Stage 00 の JavaScript 追加課題は `stage00/js/00-11-call-wasm.mjs` を編集します．
課題コード以外の JS はまずテスト・コンパイル用の教材として読んでみてください．

## 学習方針

- 解答コード・解説付きの完成実装は同梱しません．
- WAT ではできるだけスタックの状態を意識してください．
- 各課題で「なぜ動くか」「検証時にどの型が要求されるか」も説明してみてください．
- 最初は速度より正確さを重視します．
