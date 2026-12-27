(module
  ;; n <= 0 なら 0，それ以外は 1+2+...+n を返す．
  (func (export "sum_to_n") (param $n i32) (result i32)
    ;; TODO: block / loop / br_if を使う．
    i32.const 0
  )
)
