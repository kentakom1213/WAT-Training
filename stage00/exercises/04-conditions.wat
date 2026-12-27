(module
  ;; Stage 00/04: Conditions
  ;; 符号付きの比較と if / else または select を使う．

  ;; 絶対値を返す．i32 の最小値の場合はオーバーフローで同じ値を返す．
  (func (export "abs") (param $x i32) (result i32)
    (select
      ;; $x >= 0 の場合，そのまま
      (local.get $x)
      ;; $x < 0 の場合，0 から引く
      (i32.sub
        (i32.const 0)
        (local.get $x))
      ;; 条件式：$x >= 0
      (i32.ge_s
        (local.get $x)
        (i32.const 0))))

  ;; x < 0 は -1，x == 0 は 0，x > 0 は 1．
  (func (export "sign") (param $x i32) (result i32)
    ;; 負の数かどうかを判定
    (if
      ;; 条件: $x < 0
      (i32.lt_s
        (local.get $x)
        (i32.const 0))
      (then
        i32.const -1
        return))

    ;; そうでない場合（i32 を返す）
    (if (result i32)
      ;; 条件: $x == 0
      (i32.eqz
        (local.get $x))
      (then
        i32.const 0)
      (else
        i32.const 1)))

  ;; 符号付き i32 で最大の値を返す．
  (func (export "max3")
    (param $a i32) (param $b i32) (param $c i32) (result i32)
    (local $tmp i32)

    ;; $tmp を $a で初期化
    local.get $a
    local.set $tmp

    ;; $b と比較
    (if
      (i32.lt_s
        (local.get $tmp)
        (local.get $b))
      (then
        local.get $b
        local.set $tmp))

    ;; $c と比較
    (if
      (i32.lt_s
        (local.get $tmp)
        (local.get $c))
      (then
        local.get $c
        local.set $tmp))

    local.get $tmp))
