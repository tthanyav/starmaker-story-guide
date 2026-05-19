# 07 — Tips, Cheats, และเทคนิคทำเงิน

> เทคนิคเล่นเก่ง, สูตรหาเงินเร็ว, การใช้ Cheat Engine และ Save Editing
>
> ⚠️ เนื้อหาในบทนี้ใช้กับเวอร์ชัน 1.5–1.8E — รายละเอียดบางอย่างอาจเปลี่ยนใน patch ใหม่

---

## 💰 ลำดับวิธีหาเงิน (จากดีสุดไปแย่สุด)

### 1. Spirit Fighting (Master Zhen) — สำหรับ Ascension grind
- **Setup**: ซื้อ Golden Katana $5,000
- **Pay**: $2,000/spirit
- **ต่อวัน**: 3 ตัว = **$6,000/วัน**
- **เสถียร** ไม่มีโอกาสล้มเหลวหลัง setup

### 2. Tower Defense @ Amelia's Café
- **Scale ตาม difficulty**
- ดีที่สุดหลังซื้อ upgraded towers จาก **Tasha's shop @ THE LINE**

### 3. Mario's Detective Minigame
- **Pay**: $1,000–$2,000/สัปดาห์
- **ดีที่สุดสำหรับ early game** — ต้องตอบถูกแค่ **2/3** = **ไม่มีโอกาส fail**
- Advance Mario questline ไปด้วย

### 4. Photoshoot → Fan Conversion
- ลง skill points ใน **fan-conversion branch**
- เปลี่ยน subs เป็น recurring cash

### 5. Starting Cheese 🧀
- ตอนเกมถามรายได้ตอนเริ่ม → **โกหกว่ารายได้สูง** → ได้ **$600 extra** เริ่มเกม
- บางเวอร์ชัน: $800 vs default $200

---

## 🎯 Skill Point ที่ควรลงก่อน

### Priority 1
- **node "ถ่ายภาพ Anna ในครัว 2 รูป"** — community ยกให้เป็น **skill ที่ดีที่สุดสำหรับ early game**

### Priority 2
- **Creator passives** (subs/photo) จนถึง **~10K subs**

### Priority 3
- เปลี่ยนไปลง **Fan-conversion nodes** (= รายได้ recurring)

### ⚠️ คำเตือน
- **Skill points มาเร็วมาก** — community พูดว่า "max out ก่อนคาดเดา" → **อย่า hoard**

---

## 🛠️ Cheat Engine

### วิธีใช้พื้นฐาน
1. ตั้ง **Value Type = Double**
2. Search ค่าเงินปัจจุบัน
3. เล่นเกมให้เงินเปลี่ยน (หาเพิ่ม/ใช้ซื้อ)
4. Search ค่าใหม่
5. ทำซ้ำ **3–4 รอบ** จน isolate address ได้

### ใช้ได้กับ
- 💵 Cash
- 📊 Subscribers (Double เหมือนกัน)
- 💎 Skill Points (Double)

### ⚠️ ไม่มี Memory Address ตายตัว
- เกมสร้างด้วย **Unity** → address re-roll ทุกครั้งที่เปิดเกม
- ต้องค้นใหม่ทุกครั้ง

### Cheat Engine .CT Table
- มีอยู่ที่ [games-manuals.com](https://games-manuals.com/cheat-table-cheat-engine/starmaker-story-3269660)
- (บางเวลาเข้าไม่ได้ — 403)

---

## 💾 Save Editing

### ที่อยู่ Save
```
%AppData%\LocalLow\Arvus Games\Starmaker Story
```
> หมายเหตุ: v1.4+ ใช้ที่นี่; ก่อนหน้า v1.3 อยู่ที่อื่น

### รูปแบบ
- **JSON** — เปิดด้วย **Notepad++** หรือ **VS Code**

### หลักการแก้ไข
1. หา flag ที่ต้องการ
2. จด **"rid" (reference ID)**
3. **เลื่อนลงไปล่างไฟล์** → แก้ที่ **instance ที่ 2** ของ ID นั้น

### Known RIDs (สำคัญ)

| RID | คือ | หน่วย/ค่า |
|-----|-----|-----------|
| **1572** | วันในสัปดาห์ปัจจุบัน | 1.0=Mon, 2.0=Tue, ..., 5.0=Fri |
| **1573** | ชื่อวัน (string) | "Monday", ... |
| **1574** | จำนวนวันที่ผ่านไปทั้งหมด | integer |
| **1960** | **Cash** | float (แก้เพื่อ Ascension!) |
| **2688–2699** | Character relationship/bond values + character name string | varies |

### Save File สำเร็จรูป
- มีคน upload **save พร้อม $10,000,200.30 ในวันที่ 1** ที่ [SteamAH (19 ธ.ค. 2024)](https://steamah.com/starmaker-story-new-save-files-with-10-million-dollars/)
- **Plug-and-play** สำหรับ Ascension ending

---

## 🔐 Combination และความลับในเกม

### Safe Combination
- รหัส: **7172**
- ปลดล็อก: **Le Gun** — จำเป็นสำหรับเอาคนในโรงรถออก

---

## 🚀 Speedrun & Soft-lock Avoidance

### กฎทอง
1. **อย่า hike จนกว่าจะทำทุกอย่างเสร็จ** — hiking จบวันทันที
2. **Visit location ทันทีหลังได้ key item/trigger** — โดยเฉพาะ:
   - Mario quests
   - Isabella quests
   - การ delay = soft-lock
3. **อย่า max corruption Anna เร็ว** — ถ้าอยากได้ good endings
   - ครั้งที่ Anna ถึง **5 hearts** → route lock
   - Romance route ต้องการ **corruption ≤ 10**
4. **ซื้อกล้องใหม่ทุกครั้งที่ Mall มีของใหม่** — buff stack กัน

### Ascension Speedrun
- แก้ **RID 1960** ใน save → $10,000,001
- Trigger event โดย visit location ที่กำหนด
- **เร็วกว่า grind 30K subs**

### Harem Speedrun (ลำดับ)
1. รักษา Anna's depression
2. Phoenix sharing route
3. Adrian's Japan route
4. Josef: เบียร์ × 3 + ดูถูก
5. Charlotte's Yacht + "Anna" route
6. Monday Living Room → meeting

---

## ❓ Soft-lock ที่พบบ่อย (และวิธีแก้)

### Master Zhen "reset" เมื่อเข้า shrine
- เกิดจากความก้าวหน้าเควสไม่ครบ
- แก้: defeat spirits เพิ่ม + ตรวจ quest log

### Anna Yoga ปรากฏซ้ำ (1.8B)
- Bug ในเวอร์ชัน 1.8B
- **แก้ใน 1.8D/1.8E แล้ว** — update ได้

### ไม่สามารถ progress Celeste
- ต้องการครบ:
  - 30K subs
  - Toni quest จบ
  - Anna's depression รักษา
- ที่ Park: **มีคำตอบถูกแค่ 1 ตัวเลือก**

### ไม่สามารถปลดล็อก Badlands
- ต้องการ: Celeste แทน Anna บนปกนิตยสาร → คุย Joey ที่ Mall เรื่อง wifi

---

## 🎮 Tips ทั่วไปอื่นๆ

- **Pen & Paper RPG party แนะนำ**: Blue MC + Alice + Himari + Kate
- **Tower Defense**: ซื้อ tower upgrade จาก Tasha (THE LINE) ก่อนทุกอย่าง
- **Charlotte Anna route**: เริ่มที่ anal scene บน yacht — ห้าม skip!
- **Kirby Farm**: ลงทุน $50k สำหรับเครื่องรีดนม → recurring income จาก lactation
- **Spirit Fighting**: HUD เล็ก lightning = HP / icon ใหญ่ = Energy — **อย่าหมด Energy**!

---

## 📚 แหล่งข้อมูลเพิ่มเติม

- [Guide & FAQ — Starmaker Story community @ itch.io](https://itch.io/t/4082172/guide-faq)
- [Official Starmaker Guide and FAQ (Google Doc)](https://docs.google.com/document/d/1LkXWll0_8kVL23hHWWySoRwKL_4dyluPHeLQsnhvwuE/pub)
- [SteamAH — Starmaker Story Guide](https://steamah.com/starmaker-story/)
- [SteamAH — $10M Save Files](https://steamah.com/starmaker-story-new-save-files-with-10-million-dollars/)
- [ChapterCheats — Starmaker Story](https://www.chaptercheats.com/cheats/pc/689711/starmaker-story-cheat-codes)
- [YouTube — v1.8E 100% Save walkthrough](https://www.youtube.com/watch?v=6_EOw4kcEn0)

> ดูแหล่งอ้างอิงครบทั้งหมดที่ [SOURCES.md](SOURCES.md)
