# MotionControl — Magnific Studio

Tool fullstack berbasis web (Next.js 14 + Tailwind) untuk men-generate video,
motion control, dan musik melalui API **Magnific (Freepik)**.

UI direplikasi persis seperti referensi: tab `Motion Control / Video Gen / Music Gen`,
input API key (tidak disimpan), pemilih model dengan badge tier, drop area gambar
referensi, prompt, durasi, dan aspect ratio.

## Quick start

```bash
npm install
npm run dev
# buka http://localhost:3000
```

Masukkan Magnific API key Anda (format `sk-mag-...` atau key Freepik). Key
dipakai langsung dari browser ke route proxy `/api/generate` & `/api/task` —
**tidak** dipersist di server.

## Endpoints yang dipakai

Semua melalui base `https://api.freepik.com/v1` dengan header
`x-freepik-api-key: <key>`.

| Tab            | Model               | Endpoint                                                           |
|----------------|---------------------|--------------------------------------------------------------------|
| Video Gen      | Kling 2.6 Standard  | `POST /ai/image-to-video/kling-v2-6`                              |
| Video Gen      | Kling 2.6 Pro       | `POST /ai/image-to-video/kling-v2-6-pro`                          |
| Video Gen      | Kling 3 Standard    | `POST /ai/image-to-video/kling-v3`                                |
| Video Gen      | Kling 3 Pro         | `POST /ai/image-to-video/kling-v3-pro`                            |
| Video Gen      | Kling 4K            | `POST /ai/image-to-video/kling-4k`                                |
| Video Gen      | Seedance 1.5 Pro    | `POST /ai/image-to-video/seedance-1-5-pro-480p`                   |
| Motion Control | Kling 2.6 Motion    | `POST /ai/video/kling-v2-6-motion-control-pro`                    |
| Music Gen      | Magnific Music      | `POST /ai/music/generate`                                         |

Polling via `GET /ai/.../{task-id}` setiap 4 detik (max ±6 menit).

## Struktur

```
app/
  api/
    generate/route.ts   # POST proxy ke Magnific
    task/route.ts       # GET status task
  page.tsx              # UI utama
  layout.tsx, globals.css
components/             # Tab, ModelGrid, ImageDrop, Chips, dst.
lib/
  magnific.ts           # client API
  models.ts             # daftar model & metadata UI
  extractResult.ts      # normalisasi response task
```
