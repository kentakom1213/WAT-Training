(module
  ;; 1..n の中で 3 の倍数を飛ばし，7 に到達したら終了する．
  (func (export "sum_filtered") (param $n i32) (result i32)
    (local $i i32)
    (local $sum i32)
    (local $end i32)

    ;; 初期化
    (local.set $i (i32.const 1))
    (local.set $sum (i32.const 0))

    ;; $n <= 0 なら 0 を返す
    (if
      (i32.le_s (local.get $n) (i32.const 0))
      (then
        i32.const 0
        return
      )
    )

    ;; $end の設定
    (if
      (i32.le_s (local.get $n) (i32.const 6))
      (then
        (local.set $end (local.get $n))
      )
      (else
        (local.set $end (i32.const 6))
      )
    )

    block $break_loop
      loop $start_loop
        block $continue_loop
          ;; 終了条件
          (i32.gt_s (local.get $i) (local.get $end))
          br_if $break_loop

          ;; $i が 3 の倍数のとき，continue
          (i32.rem_s (local.get $i) (i32.const 3))
          i32.eqz
          br_if $continue_loop

          ;; 和を取る
          local.get $sum
          local.get $i
          i32.add
          local.set $sum
        end

        ;; $i をインクリメント
        local.get $i
        i32.const 1
        i32.add
        local.set $i

        ;; ループ先頭に戻る
        br $start_loop
      end
    end

    local.get $sum
  )
)
