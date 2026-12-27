(module
  ;; Stage 00/03: Local Variables
  ;;
  ;; t = a + b とし，t * t + c を返す．
  ;; t をローカル変数に保存し，再利用すること．
  (func (export "combine") (param $a i32) (param $b i32) (param $c i32) (result i32)
    (local $t i32)

    ;; $a + $b → $t
    local.get $a
    local.get $b
    i32.add
    local.set $t

    local.get $t
    local.get $t
    i32.mul
    local.get $c
    i32.add
  )
)
