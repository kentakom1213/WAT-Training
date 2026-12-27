(module
  ;; TODO: 下の3つは不完全・不正なコードです．
  ;; コメントを外し，各関数が型検証を通るよう修正してください．
  ;; 最初は空のモジュールとしてコンパイルに成功しますが，
  ;; 必要な export がないためテストに失敗します．

  ;; 問題 A: 余分な値がスタックに残る（drop を考える）．
  ;; (func (export "keep_first") (param $a i32) (param $b i32) (result i32)
  ;;   local.get $a
  ;;   local.get $b
  ;; )

  ;; 問題 B: 結果型を宣言した if の片方に値がない．
  ;; (func (export "choose") (param $flag i32) (result i32)
  ;;   local.get $flag
  ;;   if (result i32)
  ;;     i32.const 42
  ;;   else
  ;;   end
  ;; )

  ;; 問題 C: unreachable を使って 0 のとき trap する．
  ;; (func (export "trap_if_zero") (param $x i32) (result i32)
  ;;   local.get $x
  ;;   i32.eqz
  ;;   if
  ;;     unreachable
  ;;   end
  ;;   local.get $x
  ;; )
)
