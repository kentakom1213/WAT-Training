import { compileWat } from "../../scripts/wat.mjs";

/**
 * Exercise 00-11: JavaScript から Wasm の関数を呼び出す．
 *
 * 先に 00-01-arithmetic.wat を完成させてください．
 * compileWat は WAT ファイルを Wasm バイナリ (Uint8Array) に変換します．
 *
 * TODO:
 * 1. compileWat に下記の watPath を渡してバイナリを得る．
 * 2. WebAssembly.instantiate を呼び出して instance を得る．
 * 3. instance.exports.add / mul を呼び出して返り値を組み立てる．
 */
const watPath = new URL("../exercises/00-01-arithmetic.wat", import.meta.url);

export async function calculate(a, b) {
  // TODO: 自分で JS と Wasm を接続する．
  void compileWat;
  void watPath;
  void a;
  void b;
  return { sum: 0, product: 0 };
}
