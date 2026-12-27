# Stage 00 — WAT Fundamentals

WAT（WebAssembly Text Format）の基本文法を復習しながら，**自分で関数を書き，オペランドスタックと制御フローを説明できる**ことを目指します．
[Watlings](https://github.com/EmNudge/watlings) と内容が重複していても構いません．この Stage では線形メモリを使わず，整数・関数・変数・制御フローに集中します．

## この Stage のゴール

- `module`，`func`，`param`，`result`，`export` を使ってモジュールを書けます．
- 演算命令がスタックから値を取り出し，結果を積む順序を追えます．
- `local`，`if`，`loop`，`br`，`call`，`global` を必要に応じて使えます．
- 型検証エラーと実行時の trap の違いを説明できます．
- JavaScript から Wasm の公開関数を呼び出せます．

## 進め方

1. **ゴール**と**課題**を読み，どの動作を実装するか確認します．
2. `exercises/` の対応する WAT を開いて TODO を実装します．最初は **ヒントを見ずに**考えても構いません．
3. `pnpm test 00/01` のように問題ごとにテストします．コンパイル・型検証だけを確認するなら `pnpm check` です．
4. 通ったら**理解度の確認**に答え，スタックの値の変化や命令の役割を自分の言葉で説明します．

```sh
pnpm install
pnpm test 00/01  # 00/01 のみ
pnpm test 00     # Stage 00 の全問題
pnpm check       # WAT の構文・型検証
```

**未解答の関数は仮の値を返すため，テストが失敗して正常です．** 複数関数のある問題では関数別に結果が出ます．例えば `sub` だけ未実装の場合：

```text
✔ 00/01: add
✖ 00/01: sub
✔ 00/01: mul
✔ 00/01: div_s
```

失敗の詳細には `sub(4, 3)` のような入力値と実際の値・期待値が表示されます．
`00/09` は**誤った関数例がコメントアウトされている**ので，コメントを外して修正してください．
テストは仕様を確認するためのもので，WAT の書き方は一通りに限定しません（課題で指定した命令・考え方は練習してください）．

## 問題一覧

| 問題 | 学習テーマ | 実装する関数 |
| --- | --- | --- |
| [00/01](#0001--module--function) | Module & Function | `add`，`sub`，`mul`，`div_s` |
| [00/02](#0002--stack-machine) | Stack Machine | `evaluate` |
| [00/03](#0003--local-variables) | Local Variables | `combine` |
| [00/04](#0004--conditions) | Conditions | `abs`，`sign`，`max3` |
| [00/05](#0005--loops) | Loops | `sum_to_n` |
| [00/06](#0006--branching) | Branching | `sum_filtered` |
| [00/07](#0007--functions) | Functions | `fib` |
| [00/08](#0008--globals) | Globals | `tick`，`read`，`reset` |
| [00/09](#0009--stack-validation) | Stack Validation | `keep_first`，`choose`，`trap_if_zero` |
| [00/10](#0010--総合演習) | 総合演習 | `gcd` |
| [00/11](#0011--javascript-連携追加課題) | JavaScript 連携（追加課題） | JS の `calculate` |

## 00/01 — Module & Function

**ゴール**：関数の引数・戻り値と `export` の意味を理解し，整数の演算を WAT で書けるようになります．

**課題**：[`exercises/01-arithmetic.wat`](exercises/01-arithmetic.wat) の `add(a,b)`，`sub(a,b)`，`mul(a,b)`，`div_s(a,b)` を実装してください．
`div_s` は符号付きの除算で，結果は0方向に切り捨てます．0除算と符号付き除算のオーバーフローは trap します．

**ヒント**
- `(func (export "name") (param $a i32) (result i32) ...)`：関数を宣言・公開する構文です．
- `local.get`：引数やローカル変数の値をスタックに積みます．
- `i32.add`，`i32.sub`，`i32.mul`，`i32.div_s`：スタックから値を取り出す演算命令です．

**理解度の確認**：`i32.sub` が取り出す2つのオペランドは，どちらが左辺になりますか？`div_s` の trap と WAT の型検証エラーは何が違いますか？

**テスト**：`pnpm test 00/01`

## 00/02 — Stack Machine

**ゴール**：Flat form の命令列を読み書きし，実行中のスタックの値を追えるようになります．

**課題**：[`exercises/02-stack.wat`](exercises/02-stack.wat) に `evaluate(a,b,c)` を実装してください．
返り値は `(a + b) * (c - a)` です．**Flat form** で書いてみましょう．

**ヒント**
- `i32.const`，`local.get` はスタックに値を積みます．
- `i32.add`，`i32.sub`，`i32.mul` はスタック上の上位2つの値を消費し，結果を1つ積みます．
- `i32.sub` では，スタックの一番上が右オペランドになります．

**理解度の確認**：`local.get 0; local.get 1; i32.add; local.get 2` を順に実行したとき，各命令の直後のスタックを下から順番に書けますか？

**テスト**：`pnpm test 00/02`

## 00/03 — Local Variables

**ゴール**：計算途中の値をローカル変数に保存し，再利用できるようになります．ここでは条件分岐は必要ありません．

**課題**：[`exercises/03-locals.wat`](exercises/03-locals.wat) に `combine(a,b,c)` を実装してください．
まず `t = a + b` を計算し，**`t * t + c`** を返します．途中結果 `t` は一度だけ計算してローカル変数に保存し，2回利用してください．整数演算は `i32` のラップアラウンドに従います．

**ヒント**
- `(local $tmp i32)`：関数内のローカル変数を宣言します．**宣言は命令より前**に置きます．
- `local.set $tmp`：スタックから値を取り出して保存します．
- `local.get $tmp`：保存した値をスタックへ積みます．
- `local.tee $tmp`：値を保存しながらスタックにも残します．
- 最初は `local.set` と `local.get` で書き，動いたら `local.tee` による書き換えも試してみましょう．

**理解度の確認**：`local.set` と `local.tee` は，実行後のオペランドスタックにどんな違いがありますか？ローカル変数の初期値は何ですか？

**テスト**：`pnpm test 00/03`

## 00/04 — Conditions

**ゴール**：比較命令と `if` / `else` や `select` を使い，条件に応じた値を返せるようになります．

**課題**：[`exercises/04-conditions.wat`](exercises/04-conditions.wat) に次の3関数を実装してください．
- `abs(x)`：符号付き `i32` の絶対値を返します．`-2147483648` ではラップアラウンドにより同じ値を返します．
- `sign(x)`：負なら `-1`，ゼロなら `0`，正なら `1` を返します．
- `max3(a,b,c)`：符号付き整数として3つの値の最大値を返します．

**ヒント**
- `i32.lt_s`，`i32.gt_s`，`i32.eqz`：符号付き比較・ゼロ判定を行い，条件を `i32` として返します．
- `if` / `else`：条件が0かどうかで実行する命令列を分けます．値を返すなら `if (result i32)` を検討してください．
- `select`：スタック上の2つの候補値と条件を受け取り，値を1つ選びます．
- `max3` は `if` または `select` のどちらでも実装できます．`00/03` のローカル変数を併用しても構いません．

**理解度の確認**：`if (result i32)` の両分岐には何が必要ですか？`if` と `select` は，選ばれなかった側の計算が実行されるかどうかでどう違いますか？

**テスト**：`pnpm test 00/04`

## 00/05 — Loops

**ゴール**：`block`，`loop`，`br_if` を使って，繰り返しと終了条件を表現できるようになります．

**課題**：[`exercises/05-loops.wat`](exercises/05-loops.wat) に `sum_to_n(n)` を実装してください．
1から `n` まで（両端を含む）を足します．`n <= 0` では0を返します．

**ヒント**
- `block $exit`：分岐先としてブロックの**後ろ**を指定できます．
- `loop $repeat`：分岐先としてループの**先頭**を指定できます．
- `br_if $exit`：スタック上の条件値が0以外なら分岐します．
- ループカウンタと合計の保存には `local` を利用できます．

**理解度の確認**：`br` は `block` と `loop` でどこに飛びますか？`br_if` が条件値として取り出す型は何ですか？

**テスト**：`pnpm test 00/05`

## 00/06 — Branching

**ゴール**：ラベルへの分岐を組み合わせて，`break` と `continue` に相当する制御を組み立てられるようになります．

**課題**：[`exercises/06-branching.wat`](exercises/06-branching.wat) に `sum_filtered(n)` を実装してください．
1から `n` まで順に見て，**3の倍数は足さず，7に到達した時点で処理を終了**します．`n <= 0` なら0です．
例えば `sum_filtered(6)` は12，`sum_filtered(100)` も12です．

**ヒント**
- `i32.rem_s` で余りを求め，`i32.eqz` で3の倍数を判定できます．
- `br $label` はラベルへ無条件に分岐します．`br_if $label` は条件付きです．
- `loop` への分岐は**次の反復**，外側の `block` への分岐は**ループ終了**として使えます．
- 飛ばす前にカウンタを進めるか，入れ子の `block` を使う方法を検討してください．

**理解度の確認**：`continue` を `br` で実現するとき，カウンタの更新を忘れると何が起こりますか？`br 0` の意味は命令の位置によってどう変わりますか？

**テスト**：`pnpm test 00/06`

## 00/07 — Functions

**ゴール**：関数を呼び出す `call` と，戻り値がスタックを介して渡される仕組みを理解します．

**課題**：[`exercises/07-recursion.wat`](exercises/07-recursion.wat) の `fib(n)` を**再帰呼び出し**で実装してください．
`fib(0) = 0`，`fib(1) = 1`，`n < 0` では0を返します．

**ヒント**
- `func $fib` のように関数へ名前を付けると，`call $fib` で呼び出せます．
- 引数は呼び出し前にスタックへ積みます．戻り値は呼び出し後にスタックへ積まれます．
- 再帰には必ず終了条件が必要です．`if` と組み合わせて考えましょう．

**理解度の確認**：`call` の前後でスタックはどう変化しますか？再帰の深さが増えると実行環境にはどんな負担がかかりますか？

**テスト**：`pnpm test 00/07`

## 00/08 — Globals

**ゴール**：インスタンス内で持続する状態を `global` として管理できるようになります．

**課題**：[`exercises/08-globals.wat`](exercises/08-globals.wat) の3関数を実装してください．
- `tick()`：カウンタを1増やし，更新後の値を返します．
- `read()`：現在値を返します．
- `reset()`：カウンタを0に戻します．

初期値は0です．

**ヒント**
- `(global $counter (mut i32) (i32.const 0))`：更新可能なグローバル変数の宣言です．
- `global.get` / `global.set`：グローバル変数を読み書きします．
- `local` は関数呼び出しごと，`global` はインスタンスに属する状態です．

**理解度の確認**：別々に `WebAssembly.instantiate` したインスタンスのカウンタは共有されますか？`global` と `local` の寿命はどう違いますか？

**テスト**：`pnpm test 00/08`

## 00/09 — Stack Validation

**ゴール**：オペランドスタックの型と個数が，関数・制御構造で要求される条件と一致する必要があることを理解します．

**課題**：[`exercises/09-validation.wat`](exercises/09-validation.wat) のコメントにある不正な例を有効化し，修正してください．
- `keep_first(a,b)`：`a` を返します．
- `choose(flag)`：`flag` が0以外なら42，0なら0を返します．
- `trap_if_zero(x)`：`x` が0なら `unreachable` で trap し，それ以外は `x` を返します．

**ヒント**
- `drop`：スタックの一番上の値を取り除きます．
- `if (result i32)`：結果として `i32` を要求します．両分岐の型を確認してください．
- `unreachable`：到達すると実行時に trap します．型検証時には到達不能なコードとして特別に扱われます．
- `pnpm check` は構文・型の検証，`pnpm test 00/09` は振る舞いの検証です．

**理解度の確認**：なぜ余分な値がスタックに残ると検証に失敗する場合があるのでしょうか？`unreachable` 直後の型検証はなぜ通常と異なりますか？

**テスト**：`pnpm test 00/09`

## 00/10 — 総合演習

**ゴール**：ここまでの整数演算・ローカル変数・分岐・ループを組み合わせ，小さなアルゴリズムを実装できるようになります．

**課題**：[`exercises/10-gcd.wat`](exercises/10-gcd.wat) に `gcd(a,b)` を実装してください．
非負整数 `a,b` の最大公約数をユークリッドの互除法で求めます．`gcd(0,0)` は0です．

**ヒント**
- `i32.rem_u` または `i32.rem_s` で余りを計算できます（入力は非負整数です）．
- `loop` と `br_if` で繰り返し，`local.set` で値を更新できます．
- 更新前の値が必要な場合，ローカル変数に退避させることを検討しましょう．

**理解度の確認**：1回の繰り返しでどの値をどの順番で更新する必要がありますか？途中状態を保持する方法として，スタックとローカル変数にはどんな使い分けがありますか？

**テスト**：`pnpm test 00/10`

## 00/11 — JavaScript 連携（追加課題）

**ゴール**：WAT を Wasm バイナリに変換し，JavaScript からエクスポートされた関数を呼び出せるようになります．

**課題**：[`js/11-call-wasm.mjs`](js/11-call-wasm.mjs) の `calculate(a,b)` を実装してください．
`exercises/01-arithmetic.wat` の `add` と `mul` を JavaScript から呼び出し，`{ sum: a+b, product: a*b }` を返します．**00/01 を解いた後**に取り組みましょう．

**ヒント**
- `scripts/wat.mjs` の `compileWat(watPath)` は WAT を `Uint8Array` の Wasm バイナリに変換します．
- `WebAssembly.instantiate(bytes)` でモジュールをインスタンス化できます．返り値から `instance` を取得します．
- `instance.exports` から WAT 側で `export` した関数を呼び出せます．
- `instantiateWat` をそのまま呼ばず，`WebAssembly.instantiate` を自分で使ってみましょう．

**理解度の確認**：`export` はなぜ必要ですか？Wasm のコンパイルとインスタンス化は同じ処理でしょうか？

**テスト**：`pnpm test 00/11`

## 修了チェック

全問のテストを通した後，次を自力で説明できれば Stage 00 は完了です．

- 命令が値をスタックに積む・取り出す順序
- `local` と `global` の違い
- `if`，`block`，`loop` の制御と `br` の分岐先
- コンパイル時の型検証エラーと実行時 trap の違い
- `WebAssembly.instantiate` から `instance.exports` を呼ぶ流れ

次は **Stage 01 — Linear Memory** で，メモリ上に配置された配列の操作へ進みます．
