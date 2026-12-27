import { instantiateWat } from "../../scripts/wat.mjs";

export async function exportsOf(exercise) {
  const path = new URL(`../exercises/${exercise}.wat`, import.meta.url);
  const { instance } = await instantiateWat(path);
  return instance.exports;
}
