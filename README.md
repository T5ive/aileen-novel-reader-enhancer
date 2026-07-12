# Aileen Novel Reader Enhancer

Userscript สำหรับปรับหน้าอ่านนิยายบน `aileen-novel.online`

## Features

### General

- [x] เพิ่มปุ่มตั้งค่าในแถบ `.action_list_icon`
- [x] ซ่อน comments: `.main-col-inner > .row`
- [x] ซ่อน footer: `.site-footer`
- [x] ซ่อนเลือกตอน: `.select-view`
- [x] เพิ่มปุ่ม download chapter เป็น `.txt`
- [x] แปลงตัวอักษร private-use `E200-E207` กลับเป็นไทยจริง
- [x] Reset default

### Text

- [x] ปรับ font family
- [x] เลือก font จาก preset: Default, Noto Sans Thai (Google), System
- [x] ใช้ Google Fonts/CSS URL เองได้
- [x] ใช้ custom font file URL ผ่าน `@font-face`
- [x] ปรับ font size
- [x] ปรับ font weight
- [x] ปรับ line height
- [x] ปรับ letter spacing
- [x] ปรับ text indent
- [x] จัดข้อความชิดซ้ายหรือ justify

### Layout

- [x] ปรับความกว้างเนื้อหา
- [x] ใช้ `100%` เมื่อ width เป็น `0`
- [x] ปรับ padding เนื้อหา
- [x] แก้ `max-width` ของ `.content-area .container`

### Theme

- [x] เปลี่ยนสีพื้นหลัง
- [x] เปลี่ยนสีตัวอักษร
- [x] เปลี่ยนสีปุ่มอ่าน/ค้นหา/bookmark/download/settings
- [x] เปลี่ยนสีพื้นหลัง `.style-1` และ `.site-header .c-sub-header-nav`
- [x] Theme presets: White, Paper, Night, Blue, Gray, Sepia, Eye Protect
- [x] Save custom theme

## Install

1. ติดตั้ง Tampermonkey
   - [Chrome](https://tampermonkey.net/?ext=dhdg&browser=chrome)
   - [Firefox](https://tampermonkey.net/?ext=dhdg&browser=firefox)
   - [Edge](https://tampermonkey.net/?ext=dhdg&browser=edge)
2. Build userscript
   ```bash
   bun run build
   ```
3. ติดตั้งไฟล์นี้ใน Tampermonkey
   ```text
   dist/aileen-novel-reader-enhancer.user.js
   ```

## Usage

เปิดหน้าอ่านนิยายที่ URL แบบนี้:

```text
https://aileen-novel.online/novel/*
```

กดปุ่มรูปเฟืองในแถบปุ่มอ่านนิยาย เพื่อเปิด settings panel

## Dev

ติดตั้ง dependency:

```bash
bun install
```

รัน dev server:

```bash
bun run dev
```

ใช้ dev server เพื่อแก้ UI/TypeScript เท่านั้น. Userscript จริงต้อง build แล้วติดตั้งไฟล์ใน `dist`.

Build userscript:

```bash
bun run build
```

ผลลัพธ์:

```text
dist/aileen-novel-reader-enhancer.user.js
```

Lint:

```bash
bun run lint
```

## Structure

```text
src/main.tsx                  bootstrap userscript
src/app/App.tsx               app state + settings button
src/components/               settings panel + controls
src/config/                   default settings + theme presets
src/features/applySettings.ts apply CSS/selectors to Aileen page
src/features/downloadChapter.ts download current chapter
src/types/                    shared types
src/utils/storage.ts          localStorage helpers
```
