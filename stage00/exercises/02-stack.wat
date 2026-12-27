(module
  ;; (a + b) * (c - a) を Flat form で計算する．
  (func (export "evaluate") (param $a i32) (param $b i32) (param $c i32) (result i32)
    ;; TODO: スタック上の値の順序を意識する．
    i32.const 0
  )
)
