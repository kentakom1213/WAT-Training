(module
  ;; Stage 00/04: Conditions
  ;; 符号付きの比較と if / else または select を使う．

  ;; 絶対値を返す．i32 の最小値の場合はオーバーフローで同じ値を返す．
  (func (export "abs") (param $x i32) (result i32)
    ;; TODO
    i32.const 0
  )

  ;; x < 0 は -1，x == 0 は 0，x > 0 は 1．
  (func (export "sign") (param $x i32) (result i32)
    ;; TODO
    i32.const 0
  )

  ;; 符号付き i32 で最大の値を返す．
  (func (export "max3") (param $a i32) (param $b i32) (param $c i32) (result i32)
    ;; TODO: 00/03 で学んだローカル変数も利用できる．
    i32.const 0
  )
)
