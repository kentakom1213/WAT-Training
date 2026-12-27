# Stage 00 — WAT Fundamentals

**目的：WAT の基本構文を自力で書き，命令がオペランドスタックと制御フローに与える影響を説明できるようになること．**

[Watlings](https://github.com/EmNudge/watlings) と重複して構いません．Stage 01 の線形メモリに進む前に，ここでは**メモリを使わずに**整数演算・関数・分岐・ループを練習します．

## 使い方

1. 以下の問題文と `exercises/00-NN-xxx.wat` の TODO を確認します．
2. WAT を書き，`pnpm test 00-NN` で対象のテストを実行します（例：`pnpm test 00-03`）．
3. `pnpm check` で全 WAT の構文・型検証を確認します．
4. 「考えてみよう」の問いを言葉で説明します．

`pnpm test 00` は Stage 00 全体，`pnpm test` は全 Stage のテストです．未解答の問題が残っていれば失敗します．

### テスト結果の読み方

複数の関数を持つ課題は，**関数ごとに合否を表示**します．例えば 00-01 で `sub` だけ未実装なら，`pnpm test 00-01` の結果には次のように表示されます．

```text
✔ 00-01: add
✖ 00-01: sub
✔ 00-01: mul
✔ 00-01: div_s
```

失敗した関数の詳細には `sub(4, 3)` のように **入力引数**と実際の値・期待値が表示されます．各関数について最初に失敗した入力でその関数のテストは終了しますが，**他の関数のテストは続行**されます．00-08 は状態を持つため，関数単体の検証に加えてインスタンス間の独立性などのシナリオ別にテストします．
00-01〜00-08，00-10 は**コンパイル可能な未完成コード**です．00-09 は**コメント中の不正なコードを修正して有効化**する演習です．
解答例は含めません．

## 問題一覧

| # | テーマ | 実装する export | 到達目標 |
|---|---|---|---|
| 00-01 | Module & Function | `add`, `sub`, `mul`, `div_s` | シグネチャと四則演算 |
| 00-02 | Stack Machine | `evaluate` | Flat form と評価順序 |
| 00-03 | Local Variables | `max3` | `local.get/set/tee` |
| 00-04 | Conditions | `abs`, `sign` | `if/else` と比較 |
| 00-05 | Loops | `sum_to_n` | `block`, `loop`, `br_if` |
| 00-06 | Branching | `sum_filtered` | `br` による break / continue |
| 00-07 | Functions | `fib` | 再帰，`call` |
| 00-08 | Globals | `tick`, `read`, `reset` | 可変 `global` とインスタンス状態 |
| 00-09 | Stack Validation | `keep_first`, `choose`, `trap_if_zero` | `drop`, `unreachable`, 型検証 |
| 00-10 | 総合演習 | `gcd` | ユークリッドの互除法 |
| 00-11 | JS 連携（追加課題） | JS の `calculate` | `WebAssembly.instantiate` と export の呼出し |

### 00-01 — Module & Function

`add(a,b)`, `sub(a,b)`, `mul(a,b)` はそれぞれ 32-bit 整数の加減乗算を返します．
`div_s(a,b)` は**符号付き**整数除算（0 に向かう切り捨て）です．0 除算と符号付き除算のオーバーフローは trap します．
**考えてみよう**：`i32.add` のオペランドはどこから来ますか？戻り値はどこに置かれますか？

### 00-02 — Stack Machine

`evaluate(a,b,c)` は `(a+b)*(c-a)` を返します．Flat form で書いてみてください．
**スタック追跡**：`local.get 0; local.get 1; i32.add; local.get 2` の各命令の直後にある値を，下から順番に列挙してみてください．
**考えてみよう**：`i32.sub` が取り出す2つの値の順序はどうなりますか？

### 00-03 — Local Variables

`max3(a,b,c)` は3個の符号付き整数の最大値を返します．ローカル変数を宣言して書いてみてください．
**考えてみよう**：`local.set` と `local.tee` はスタックに何を残しますか？

### 00-04 — Conditions

`abs(x)` は絶対値，`sign(x)` は負なら -1，0 なら 0，正なら 1 を返します．
`abs(-2147483648)` は `i32` のラップアラウンドにより -2147483648 を返すものとします．
**考えてみよう**：`if (result i32)` で両分岐にはどんなスタック上の値が必要ですか？

### 00-05 — Loops

`sum_to_n(n)` は 1 から n までの整数の総和を返します．`n <= 0` は 0 とします．`block` と `loop` を使ってください．
**考えてみよう**：`br 0` は `block` の内部と `loop` の内部で何が違いますか？

### 00-06 — Branching

`sum_filtered(n)` は，1 から n まで順番に見て，**3 の倍数を飛ばし，7 に到達したらそこで終了**し，採用した整数の和を返します．`n <= 0` は 0 とします．
例：`sum_filtered(6) = 1+2+4+5 = 12`，`sum_filtered(100) = 12`．
**考えてみよう**：WAT の `br` を使って「次の反復」と「ループ脱出」をどのように表現しますか？

### 00-07 — Functions

`fib(n)` は Fibonacci 数を**再帰呼出し**で求めます．`fib(0) = 0`，`fib(1) = 1`，`n < 0` は 0 とします．
**考えてみよう**：`call` が受け取る引数と戻り値はスタック上でどう扱われますか？

### 00-08 — Globals

`tick()` はインスタンスのカウンタを 1 増加させ，増加後の値を返します．`read()` は現在値を返し，`reset()` は0に戻します．初期値は0です．
**考えてみよう**：異なる2つの Wasm インスタンス間で `global` の値は共有されますか？

### 00-09 — Stack Validation

WAT ファイルのコメントに，そのままでは検証に失敗する関数が書かれています．
コメントを外し，型検証を通るように修正してください．
`keep_first(a,b)` は a を返し，`choose(flag)` は flag が非0なら 42，0なら 0 を返します．
`trap_if_zero(x)` は x が0なら `unreachable` により trap し，非0なら x を返します．
**考えてみよう**：スタックに値を余分に残した場合，なぜエラーになりますか？`unreachable` 直後の型検証はどう扱われますか？

### 00-10 — 総合演習

`gcd(a,b)` は非負整数の最大公約数をユークリッドの互除法で求めます．`gcd(0,0)=0` とします．
**考えてみよう**：演算で使う値をスタックのまま扱うか，ローカル変数に保存するか，何を基準に判断しますか？

### 00-11 — JavaScript 連携（追加課題）

`js/00-11-call-wasm.mjs` の `calculate(a,b)` を実装してください．
`exercises/00-01-arithmetic.wat` を Wasm にコンパイルし，`WebAssembly.instantiate` で実行して，
`{ sum: a+b, product: a*b }` を返します．**00-01を解いたあと**に取り組んでください．
`scripts/wat.mjs` の `compileWat` は再利用できますが，`instantiateWat` をそのまま呼ぶのではなく，自分で `WebAssembly.instantiate` を呼んでみてください．
**考えてみよう**：WAT の `export` と JS の `instance.exports` はどう対応していますか？

## 完了条件

10問＋JSの追加課題のテストを通し，`block` と `loop` の分岐先，スタックの型検証，JSからの `export` 呼出しを説明できること．
