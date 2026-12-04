// main.ts — Boost X entry (boost-x-daily-20261204-0800)
// Tugas program ini sederhana: bawa daftar postingan X dari POSTS.json
// ke dalam folder output, persis apa adanya, lalu berhenti dengan sukses.
// Hanya memakai modul bawaan Node 22, tanpa dependensi luar.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Folder kerja bot (tempat POSTS.json tinggal) dan folder tujuan output
// dibaca dari environment yang disediakan harness; kalau tidak ada,
// pakai direktori saat ini dan subfolder "out".
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// 1. Baca daftar postingan dari POSTS.json di folder bot.
const sourcePath = join(botDir, "POSTS.json");
const payload = readFileSync(sourcePath, "utf8");

// Validasi ringan: pastikan isinya JSON yang sah dengan kunci "posts"
// berupa array. Isi file tetap disalin apa adanya; pemeriksaan ini hanya
// memastikan file yang disalin memang daftar postingan yang valid.
const parsed = JSON.parse(payload) as unknown;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a \"posts\" array");
}

// 2. Pastikan folder output tersedia.
mkdirSync(outputDir, { recursive: true });

// 3. Salin isi POSTS.json ke folder output dengan nama yang sama,
//    tanpa mengubah satu byte pun.
const targetPath = join(outputDir, "POSTS.json");
writeFileSync(targetPath, payload, "utf8");

// 4. Beri tahu harness bahwa penyalinan selesai, beserta ukuran byte
//    yang disalin, supaya jejak run-nya mudah diperiksa.
console.log(
  `Copied ${sourcePath} -> ${targetPath} (${Buffer.byteLength(payload, "utf8")} bytes)`
);
