(module
  ;; fib(0)=0，fib(1)=1，fib(n<0)=0．再帰で求める．
  (func $fib (export "fib") (param $n i32) (result i32)
    (i32.le_s (local.get $n) (i32.const 0))
    if
      i32.const 0
      return
    end

    (i32.eq (local.get $n) (i32.const 1))
    if
      i32.const 1
      return
    end

    ;; fib(n-2)
    local.get $n
    i32.const 2
    i32.sub
    call $fib

    ;; fib(n-1)
    local.get $n
    i32.const 1
    i32.sub
    call $fib

    i32.add
  )
)
