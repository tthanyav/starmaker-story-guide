# 08 — ประวัติเวอร์ชัน Starmaker Story

> ข้อมูลรวบรวมจาก [itch.io devlog](https://arvusgames.itch.io/starmakerstory/devlog) และเธรดในชุมชน itch.io

---

## 🎯 เวอร์ชันล่าสุด: 1.8E "Valentine's Update"

**วันวางจำหน่าย**: 15 กุมภาพันธ์ 2026 (เผยแพร่บน Patreon ในช่วงเดียวกับ 1.8D bugfix บน itch.io)

**ลักษณะของ release**: 1.8E เป็น **build สาธารณะที่ถูก rebrand ในธีม Valentine's** โดยรวมเนื้อหาใหม่ของ 1.8B + bugfix chain ของ 1.8C/1.8D ไว้ในตัวเดียว นักพัฒนา "Dr. Muramasa" ระบุในชุมชน itch.io ว่า:

> *"check the log for 1.8B to see what was added, after that, all other lettered versions were created due to bug corrections."*

ดังนั้น **ไม่มี devlog แยกสำหรับ 1.8E** บน itch.io — devlog ล่าสุดเป็น "Starmaker 1.8D Bugfix"

### 📦 เนื้อหาใหม่ทั้งหมดในช่วง 1.8 → 1.8E

#### สถานที่ใหม่ / มินิเกมใหม่
- **สถานที่ Downtown ใหม่** พร้อม **มินิเกมแนวคาสิโน 2 เกม** (luck-based)
- **มินิเกมเช็ดกระจก (window-cleaning)** กับ Anna
- **มินิเกมสู้ผี (ghost-fighting)** ที่รีเวิร์คใหม่ — สามารถ recruit **Himari หรือ Kate** มาช่วยได้
- มินิเกมงานบ้านใน **ห้องนั่งเล่นใหม่** และมินิเกมล้างจานปรับปรุงใหม่

#### ตัวละครและฉากใหม่
- **Sofia** ตัวละครใหม่ที่สามารถ recruit เข้าทีมได้
- ฉาก/อีเวนต์ใหม่สำหรับ: **Norah, Himari, Kate, Anna, Adrian, Evelyn, Ken, Samantha, Toni**
- ฉาก **beach scene** ใหม่กับ Anna
- ตัวเลือกบทสนทนาใหม่กับ Anna หลังอาบน้ำ
- ตัวเลือกบทสนทนาใหม่ในห้องนั่งเล่นตอน Anna "sweating"
- Anna 2-heart progression ตอนนี้ถูก gate ด้วย cozy events ก่อนเปลี่ยนเป็น basement studio

#### ระบบ
- **Quest log สร้างใหม่ทั้งหมด** — ข้อความใหม่, เควสใหม่, ความชัดเจนดีขึ้น
- **Save/load system ยกเครื่อง** — UX ดีขึ้น, overwrite slot ได้
- **Fan skill tree** ออกแบบใหม่ให้ใช้งานได้มากขึ้น — outfits ให้ fan bonus ด้วย
- **Character shader ใหม่** ที่มี "fake 2D global illumination" — ตัวละครเรนเดอร์ดีขึ้น

#### Bug fixes (มาจาก 1.8C/1.8D)
- Autosave ใช้ slot 1 **และ** slot 2 (เดิมใช้แค่ slot 1)
- Max save slots: 999 → **1,999**
- Delay 2 วินาทีตอน overwrite/delete save
- Fix Zhen ปรากฏที่ shrine ผิด
- Fix Nikki ปรากฏซ้ำสองครั้ง
- Fix Anna ปรากฏซ้ำสองครั้งระหว่าง yoga event
- Fix VFX ของ photo good/bad rating ที่หายไป
- Fix ชื่อเควสผิดใน completion popup
- Fix photo (Lewd)/(Charming) ที่ปลดล็อกก่อน nude stage ของ Anna
- Charlotte และ Anna living-room events มี priority สูงสุด
- ลบไฟแดงที่หลุดออกมาด้านล่างหน้าจอตอนเช็ดกระจก
- เพิ่ม tower range indicator ที่ขาดไป (Tower Defense)
- Delay 1 วินาทีตอนเริ่ม Anna kitchen dialogue (กัน softlock)

---

## 📅 ตารางเวอร์ชันทั้งหมด

| Version | วันที่ | ไฮไลต์ |
|---------|--------|--------|
| **1.8E** | 15 ก.พ. 2026 | Valentine's Update — public bundle ของ 1.8B + bugfix 1.8C/1.8D |
| **1.8D** | 15 ก.พ. 2026 | Bugfix wave (save slots, Zhen/Nikki/Anna duplicates, photo VFX, softlock) |
| **1.8C** | ก.พ. 2026 (Discord-only) | Hotfix เล็กสำหรับมินิเกมเช็ดกระจก |
| **1.8B** | 14 ก.พ. 2026 | **Content patch ใหญ่**: Downtown + casino, window-cleaning, Sofia, ghost fight ใหม่, quest log ใหม่, save/load ใหม่, fan skill tree ใหม่, character shader ใหม่ |
| **1.8** | 24 ธ.ค. 2025 | **Trait System** (Lewd/Smart/Athletic/Creative/Charming) + **Anna mood system** + Harbor District (Dr. Evelyn Frost) + Library + รีเวิร์ค Downtown/Suburbs Pool/Church/Suburbs Park + Neon Row & StarCon รีเวิร์ค + Emma cryptid hunt + Astrid vampire lair + Alice's Quest + Joey late-game shop + 50+ mini talk events + Anna/Charlotte pool scenes + Haniya & Norah visual rework + Amelia หน้าน่ารักขึ้น + 100+ CG รีเวิร์ค + save system รีเวิร์ค |
| **1.7** | 31 ส.ค. 2025 | Map transition เร็วขึ้น ~300% + **Plainview** (milk-production crisis) + **Tabletop Adventure** pen-and-paper RPG (25+ ตัวละคร, Tasha Coins) + Weekend Skip & Outdoor Photographer traits + peek Adrian/Josef's PC + **Nyxara** รีเวิร์ค (secret route) + **Claudia** "Peak City News 2.0" + **Charlotte** bodyguard storyline + 30+ character graphics รีดรอว์ + dialogue speed + audio slider + Halloween & Easter events |
| **1.6B** | 3 มิ.ย. 2025 | Hotfix สำหรับ 1.6 |
| **1.6 / 1.6A** | 2 มิ.ย. 2025 | **Holidays system** (Halloween, Christmas, New Year's, Valentine's, Easter, birthdays) + **weather system** (ฝน/หิมะ) + Gabriel/Haniya post-story + Zuri at the bar (Wed) + "Quick Save" → "Auto Save" + softlock/UI fixes |
| **1.5C** | 15 มี.ค. 2025 | Bugfix/polish 1.5 |
| **1.5B** | 21 ก.พ. 2025 | Follow-up patch |
| **1.5** | 18 ก.พ. 2025 | **Starmaker creator browsing** + in-game livestreams & movies + **Badlands** district + Himari arc + Charlotte sidequest + **Celeste** (antagonist) + **Antonia** + 50+ Anna greetings + yacht scene + Anna outfit ใหม่ 3 ชุด + motorbike minigame + 2 weekend vacation activities + grocery/car-wash/maid services + 50% ของ sprites รีดีไซน์ + 25+ CG รีเวิร์ค + intro ใหม่ + save system รีเวิร์ค |
| **1.4 / 1.4A** | 16 ธ.ค. 2024 | Nightclub events และ profile improvements |
| **1.3 / 1.3B** | 5–8 ต.ค. 2024 | World map navigation + shrine storyline |
| **1.2 / 1.2A / 1.2B** | 28–30 ส.ค. 2024 | Mario Di Luca questline + corruption cleanup |
| **1.1 / 1.1A** | 31 ก.ค. – 1 ส.ค. 2024 | Quest log + multiple save slots |
| **1.0B / 1.0C** | 25–26 ก.ค. 2024 | Initial public release polish |

---

## 🔗 ลิงก์เพิ่มเติม

- [Starmaker Story devlog ทั้งหมด](https://arvusgames.itch.io/starmakerstory/devlog)
- [Patreon Arvus Games](https://www.patreon.com/arvusgames)
- ดูแหล่งอ้างอิงทั้งหมดได้ที่ [SOURCES.md](SOURCES.md)
