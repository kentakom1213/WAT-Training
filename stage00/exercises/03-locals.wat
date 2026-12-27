(module
  ;; Stage 00/03: Local Variables
  ;;
  ;; t = a + b とし，t * t + c を返す．
  ;; t をローカル変数に保存し，再利用すること．
  (func (export "combine") (param $a i32) (param $b i32) (param $c i32) (result i32)
    ;; TODO: ローカル変数を宣言し，途中結果を保存して再利用する．
    ;; ヒント: (local $tmp i32) は命令より前に宣言する．
    i32.const 0
  )
)
