import { readFile } from "node:fs/promises";
import wabtFactory from "wabt";

const wabtPromise = wabtFactory();

/** WAT をコンパイル・検証して Wasm バイナリを返す． */
export async function compileWat(path) {
  // 日本語コメントも含めて UTF-8 のバイト列として渡す．
  const source = await readFile(path);
  const wabt = await wabtPromise;
  const parsed = wabt.parseWat(String(path), source);

  try {
    parsed.resolveNames();
    parsed.validate();
    return Uint8Array.from(parsed.toBinary({ log: false, write_debug_names: true }).buffer);
  } finally {
    parsed.destroy();
  }
}

/** Wasm のコンパイルとインスタンス化は別の段階であることも意識してみよう． */
export async function instantiateWat(path, imports = {}) {
  const bytes = await compileWat(path);
  return WebAssembly.instantiate(bytes, imports);
}
