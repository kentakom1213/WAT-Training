(module
  ;; 3個の符号付き i32 の最大値を求める．
  (func (export "max3")
    (param $a i32) (param $b i32) (param $c i32) (result i32)
    (local $tmp i32)

    ;; $tmp を $a で初期化
    (local.set $tmp
      (local.get $a))

    ;; $b と比較
    (select
      ;; true のとき
      (local.get $tmp)
      ;; false のとき
      (local.get $b)
      ;; 条件式 $tmp > $b
      (i32.gt_s
        (local.get $tmp)
        (local.get $b)))
    local.set $tmp

    ;; $c と比較
    (select
      ;; true のとき
      (local.get $tmp)
      ;; false のとき
      (local.get $c)
      ;; 条件式 $tmp > $c
      (i32.gt_s
        (local.get $tmp)
        (local.get $c)))
    local.set $tmp

    local.get $tmp))
