(module
  ;; (a + b) * (c - a) を Flat form で計算する．
  (func (export "evaluate") (param $a i32) (param $b i32) (param $c i32) (result i32)
    local.get $a
    local.get $b
    i32.add
    local.get $c
    local.get $a
    i32.sub
    i32.mul
  )
)
