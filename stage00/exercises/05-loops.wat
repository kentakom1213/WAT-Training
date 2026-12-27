(module
  ;; n <= 0 なら 0，それ以外は 1+2+...+n を返す．
  (func (export "sum_to_n") (param $n i32) (result i32)
    ;; ループで使うローカル変数の定義
    (local $i i32)
    (local $sum i32)

    ;; $n <= 0 の場合を弾く
    (i32.le_s
      (local.get $n)
      (i32.const 0))
    if
      i32.const 0
      return
    end

    ;; ローカル変数の初期化
    (local.set $i
      (i32.const 0))
    (local.set $sum
      (i32.const 0))

    ;; ループで和を取る
    block $break_loop
      loop $sum_loop
        ;; $i > $n ならばループから抜ける
        ;; （$break_loop にブランチする）
        (i32.gt_u
          (local.get $i)
          (local.get $n))
        br_if $break_loop

        ;; $sum に $i を足す
        local.get $sum
        local.get $i
        i32.add
        local.set $sum

        ;; $i をインクリメント
        local.get $i
        i32.const 1
        i32.add
        local.set $i

        ;; ループ先頭に戻る
        br $sum_loop
      end
    end

    local.get $sum))
