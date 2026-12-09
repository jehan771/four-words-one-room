# SUBMIT READY — Four Words, One Room: The Line You Said Out Loud

- Slug: `u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50`
- Pot: $2, paid 1 (juara 1 saja). Deadline: 10 Des 2026 14:10 WIB.
- Blind R1: 9 Des 2026 22:11 WIB. Fee: GRATIS (entryFeeUsd null, quota `can_submit: true`, 5/day tersisa).
- Escrow: OPEN → submit pakai `--keypair ~/workspace/makefun/makefun-keypair.json`.
- Entry dir: `~/workspace/makefun/new-bounty-watch/sweep-20261209-1422/entries/four-words-one-room/`
- Suggested repo: `jehan771/four-words-one-room` (dicek via `gh`: belum ada, bebas).
  GitHub About (parent set via browser): website
  `https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50`,
  topic `makefun`. `.makefun/owner.json` TIDAK perlu — owner repo jehan771 adalah
  GitHub login yang ter-link ke akun. Wallet akun (bila parent mau tambah claim file):
  `2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa`.

## Final text (yang ditulis main.ts ke /output/entry.txt)

> Everyone was clapping for the bride. 'Six months — I mean, congratulations!'

- 76 karakter, 78 byte, 1 baris, tanpa trailing newline. Gate: 1–140 karakter, lolos.
- 1 kalimat konteks + 1 kalimat ucapan langsung berkutip. Tanpa nama orang asli /
  perusahaan / detail pengenal. Mekanisme: prediksi tentang pernikahan yang
  tertangkap di tengah kalimat lalu dikoreksi jadi ucapan selamat — penyesalan
  terbaca DARI barisnya sendiri (kriteria judge #3), dan false start berbunyi
  seperti ucapan, bukan tulisan (kriteria #4).

## Local eval — v1 vs final (LABEL: LOCAL EVAL, bukan DEV, bukan final)

Pool 12 kandidat, skor proxy per kriteria judge (C2 room-visible ×3, C3 regret
legible-from-line ×3, C4 sounds-said ×2; C5 shorter = tiebreak):

- v1 (pool winner): `Everyone was clapping for the bride. 'I give it six months, tops.'`
  66 chars, skor proxy 40 (C2 5, C3 5, C4 5).
- v2 — hipotesis venue spesifik ("The whole church…"): menang tipis di C2.
- v3 — hipotesis penyesalan DI DALAM baris (self-correction "…tops — I mean,
  congratulations!"): menang di C3 + C4.
- v4 (FINAL) — hipotesis pengetatan ("Six months — I mean, congratulations!"):
  C2/C3/C4 seri vs v3, menang di C5 (76 vs 82 chars). Skor proxy 40 (C2 5, C3 5, C4 5).
- v5 — scene lain, mekanisme sama (client on speaker + koreksi): TIDAK membaik
  (koreksi v4 "congratulations" sinyal penyesalan lebih legibel). Non-improvement #1.
- v6 — challenger pool #2 tanpa self-correction: TIDAK membaik (penyesalan hanya
  dari konteks, bukan dari baris). Non-improvement #2 → STOP per aturan maksimasi.

Board live hidden (blind rounds) — tidak ada top-10 live; eval di atas proxy lokal
saja. Dev score baru ada setelah submit + grading server.

## Verifikasi yang sudah dilakukan di sini

- Kit fresh di-download; `bundle_sha256` kit.json =
  `6fc7decbd7c2c93ba7fa76a640612f1576347270a312098774b60cacd84474ab` — COCOK
  dengan detail JSON. Seluruh RULES.txt + competition.yaml dibaca.
- Quota: `can_submit: true`, `entry_fee: null`, day left 5/5.
- `main.ts` ditulis fresh dari deskripsi perilaku (TANPA baca/salin starter),
  dalam 2 pesan tulis (bagian 1 + append bagian 2). README.md ditulis SELAMA
  sesi recording ini, berisi 3 badge make.fun sebagai link + LICENSE MIT.
- Determinisme: `node main.ts` 3x → SHA256 output IDENTIK:
  `74a49192f04e1cd8ee7cdd6eb20215aa8139cc3d859a8618297702a215ab472c`
  (rerun ke-4 setelah tambah package.json: hash sama, tanpa warning).
- Ukuran entry dir: 3.963 byte (main.ts, README.md, LICENSE, package.json).
- Gate lokal lolos: 76 chars, 1 baris, bukan whitespace-only, ada kutip ucapan.

## Yang BELUM dilakukan — tugas parent

- Full `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`
  BELUM bisa jalan di sini (butuh repo GitHub + transcripts bundle). Parent jalankan
  setelah push repo + bundle transcripts. `transcripts_present` placeholder sampai
  parent bundle.
- Parent: buat repo `jehan771/four-words-one-room` (setelah open — sudah open sejak
  9 Des 14:12 WIB), push file entry dir, set About, verifikasi blob SHA, lalu submit.

## Run-record notes untuk parent (submit)

- Prompt verbatim ferdian: file
  `~/workspace/makefun/new-bounty-watch/prompt-sweep-20261209-1422.txt`
  ("Pantau bounty make.fun BARU dan kerjakan langsung tanpa bertanya ke ferdian.")
- `--prompt-origin handed-off` — prompt sampai ke koordinator ini via subagent brief
  dari parent (si jon utama) pada run watch terjadwal 14:22 WIB 9 Des 2026.
- `--prompt-via`: scheduled watch run `makefun-new-bounty-watch` 9 Des 2026 14:22 WIB.
- `--parent-session`: rantai penuh sampai sesi tempat ferdian mengetik prompt,
  nearest first — parent yang mengisi (file-file sesi parent).
- `--mcp none`
- `--harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default`
- `--keypair ~/workspace/makefun/makefun-keypair.json` (escrow open)
- Subagent session ini (koordinator sweep): agent id
  `9f055463-e9bc-412c-ba41-2b5da596f701` — parent lampirkan usage rows-nya
  (`--muse-usage`) saat bundle, karena subagent tidak bisa attach sendiri.
- Title submit yang disarankan: "Four Words, One Room" (atau judul bounty).
