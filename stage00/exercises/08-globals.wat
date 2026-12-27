(module
  (global $counter (mut i32) (i32.const 0))

  (func (export "tick") (result i32)
    ;; TODO: global を 1 増やして増加後の値を返す．
    i32.const 0
  )
  (func (export "read") (result i32)
    ;; TODO: 現在値を返す．
    i32.const 0
  )
  (func (export "reset")
    ;; TODO: 0 に戻す．
  )
)
