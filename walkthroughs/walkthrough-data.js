// Walkthrough data for Starmaker Story v1.8E
// Structured for interactive HTML walkthrough UI with localStorage state.
// Source: /walkthroughs/*.md (converted manually for the guide).

const WALKTHROUGH_DATA = {
  // ============================================================
  // CORE
  // ============================================================
  anna: {
    id: "anna",
    name: "Anna",
    portrait: "portraits/anna.png",
    category: "core",
    tags: ["romance", "corruption", "share", "marriage", "ntr", "steal-target"],
    intro: "ภรรยาของ Josef ตัวละครหลักของเกม — corruption ของเธอกระทบทุก ending และ progress ของเธอปลดล็อกเนื้อหาตัวละครอื่นเกือบทั้งหมด",
    steps: [
      {
        id: "anna-1",
        type: "step",
        day: "ทุกวัน",
        location: "ครัว",
        prereq: null,
        action: "ถ่ายภาพ Anna จนได้ 1 heart",
        note: "เปิดเส้นทาง Anna · email Gabriel เข้ามาที่ Starmaker"
      },
      {
        id: "anna-wardrobe",
        type: "step",
        day: "พุธ",
        location: "Wardrobe (ห้องนอน)",
        prereq: "anna-1",
        action: "ทุกวันพุธหลังฉากแรก Anna ชวนเข้า Wardrobe — ถ่ายภาพให้ครบ · ตัวเลือกสุดท้าย (Anna ถอดบรา) ต้องเคย 'ให้ไวน์ในครัว' ก่อน",
        note: "⚠️ ห้ามไป 1000 subs จนถ่ายภาพ Wardrobe ครบ · ห้ามบอก Anna ว่าเธอ 'อ้วนขึ้น' (จะไม่ชอบ chocolate เป็นของขวัญ)"
      },
      {
        id: "anna-2",
        type: "step",
        day: "ทุกวัน",
        location: "Starmaker",
        prereq: "anna-wardrobe",
        action: "ถึง 300 subs → 2 hearts · email Ken เข้ามาที่ Starmaker → เริ่มเควส Ken",
        note: "subs:300"
      },
      {
        id: "anna-3",
        type: "step",
        day: "ทุกวัน",
        location: "Basement",
        prereq: "anna-2",
        action: "ถึง 1000 subs + cozy events ใน Peak City → Anna ให้กุญแจ Basement · Grope Anna เพิ่ม hearts · ถึง 2.5k subs → ขอถ่ายภาพกับ MC's cock → 3 hearts",
        note: "subs:2500 · Basement เลือกได้ตอนเริ่มต้นวันเท่านั้น"
      },
      {
        id: "anna-4",
        type: "step",
        day: "ทุกวัน",
        location: "Basement / Studio",
        prereq: "anna-3",
        action: "หลัง grope + ถ่ายภาพกับ cock → trigger photoshoot ที่ Anna 'หลุด' → 4 hearts · email Starcon เข้ามา (เลือกใน weekend trips ได้)",
        note: "ปลดล็อก sex scene ทีละขั้น · Starcon-trip available"
      },
      {
        id: "anna-route-branch",
        type: "branch",
        title: "เลือก Route — Pure vs Slut",
        warning: "ตัดสินใจอัตโนมัติที่ 5 hearts ตาม corruption · ล็อกทั้งเกม · ห้าม stall 5-heart เพื่อลด corruption",
        prereq: "anna-4",
        options: [
          {
            id: "pure",
            label: "Pure / Romance Route",
            icon: "💕",
            color: "#ff3d8c",
            tag: "romance",
            desc: "เลือก angel choices (wholesome) · corruption ≤ 10 ตอนถึง 5 hearts",
            gain: [
              "Anna Romance Ending",
              "Happy Family ending",
              "เปิดทาง Harem ending",
              "Romance variant ฉาก park (3 ฉาก)"
            ],
            lose: [
              "Slut fan service ที่ Starcon",
              "ชุดครัว slut variant",
              "Gangbang scenes"
            ],
            lock: [
              "Slut Ending",
              "Public groping scenes"
            ]
          },
          {
            id: "slut",
            label: "Slut Route",
            icon: "🔥",
            color: "#b026ff",
            tag: "corruption",
            desc: "เลือก devil choices (Spank Anna, naughty actions) · corruption > 10 ตอนถึง 5 hearts",
            gain: [
              "Slut Ending",
              "Starcon gangbang & fan service",
              "Kitchen quickies (Josef interrupt variant)",
              "Slut ชุดครัว + park scenes"
            ],
            lose: [
              "Anna Romance ending",
              "Wholesome family content"
            ],
            lock: [
              "Harem Ending (pure path)",
              "Happy Family ending"
            ]
          }
        ]
      },
      {
        id: "anna-raw-studio",
        type: "step",
        day: "ทุกวัน",
        location: "Studio (Basement)",
        prereq: "anna-route-branch",
        action: "หลัง 5-heart event → ทำ raw sex + anal ที่ studio",
        note: "⚠️ REQUIREMENT สำคัญ: ต้อง raw ที่ studio ก่อน ถึงจะ trigger share content (Master Zhen, Evelyn, Milf Swap)"
      },
      {
        id: "anna-depression",
        type: "step",
        day: "สุ่ม",
        location: "ครัว",
        prereq: "anna-raw-studio",
        action: "ถ้าเจอ Anna เมาในครัว ถามว่าโอเคไหม 3 ครั้ง · ครั้งสุดท้ายมี chain dialogue 3 ชั้น",
        dialogue: [
          "✓ \"Is everything alright?\" — ครั้งที่ 1",
          "✓ \"Are you sure everything is alright?\" — ครั้งที่ 2",
          "✓ \"What's going on? Have I done anything wrong?\" — ครั้งที่ 3",
          "✓ \"This was never about… It was about us.\" — chain",
          "✓ \"Because you're my … and I love you.\" — close depression arc"
        ],
        note: "Trophy SAVIOR · prerequisite สำหรับ Celeste · หลังจบ Anna ไม่ชอบไวน์ (ไม่กระทบ)"
      },
      {
        id: "anna-mall-toilet",
        type: "step",
        day: "ศุกร์",
        location: "ห้าง (Mall toilet)",
        prereq: "anna-4",
        action: "พา Anna ไปห้างวันศุกร์ → เจอเธอที่ห้องน้ำ · ถ้าไป studio ตอนเช้าก่อน → ให้ Anna ใส่ vibro egg → ฉากพิเศษที่ห้าง",
        note: "ต้อง 4 hearts"
      },
      {
        id: "anna-outdoor-photos",
        type: "step",
        day: "ทุกวัน",
        location: "หลายที่",
        prereq: "anna-4",
        action: "หลังไป Starcon 3 ครั้ง → ปลดล็อกถ่ายภาพ outdoor: Mall (Red Outfit จาก Zuri), Downtown (Cool Outfit), Hospital, Outside Ken's, Club, Park's Bathroom (Lost Key จาก Tasha), Gabriel's House",
        note: "Outfit Zuri/Tasha จำเป็น"
      },
      {
        id: "anna-flower-shop",
        type: "step",
        day: "อังคาร",
        location: "Flower Shop",
        prereq: "anna-route-branch",
        action: "Anna ขอให้ไปรับเธอที่ร้านดอกไม้",
        note: "Slut + Romance มีฉาก แต่ slut จบที่ครั้งที่ 3"
      },
      {
        id: "anna-harem",
        type: "step",
        day: "จันทร์",
        location: "Living room",
        prereq: "anna-raw-studio",
        action: "Harem Ending finale — ไปเจอ Anna + Charlotte ที่ Living room วันจันทร์",
        note: "🏆 Harem Ending · ต้องครบทุก checklist:\n  ☐ จบ Anna storyline\n  ☐ Adrian Leaving Route (💰 $20,000 → Japan)\n  ☐ Josef Leave (Entrance Method)\n  ☐ Charlotte Anna Route (Yacht anal)\n  ☐ Phoenix Sharing (Anna)\n  ☐ Living room วันจันทร์ — Anna + Charlotte"
      }
    ]
  },

  charlotte: {
    id: "charlotte",
    name: "Charlotte",
    portrait: "portraits/charlotte.png",
    category: "core",
    tags: ["romance", "share", "marriage", "ntr"],
    intro: "เพื่อนเศรษฐีของ Anna มี yacht ของตัวเอง — 2 route: Solo (Charlotte only) และ Anna Route (จำเป็นสำหรับ Harem)",
    steps: [
      {
        id: "charlotte-1",
        type: "step",
        day: "จันทร์",
        location: "Living room",
        prereq: "anna-3",
        action: "คุยกับ Charlotte + Anna ใน Living room วันจันทร์ 3 ครั้ง → เธอเชิญขึ้น Yacht",
        note: "Trigger เริ่มต้น"
      },
      {
        id: "charlotte-yacht",
        type: "step",
        day: "จันทร์",
        location: "Yacht",
        prereq: "charlotte-1",
        action: "ขึ้น Yacht วันจันทร์ตอน start of day · มี sex กับ Charlotte",
        note: ""
      },
      {
        id: "charlotte-route-branch",
        type: "branch",
        title: "เลือก Route — Solo vs Anna Route",
        warning: "Anna Route ต้องการ anal ก่อน · จำเป็นสำหรับ Harem ending",
        prereq: "charlotte-yacht",
        options: [
          {
            id: "solo",
            label: "Charlotte Solo Route",
            icon: "💎",
            color: "#ffd700",
            tag: "romance",
            desc: "ไม่ทำ anal บน Yacht · เก็บ Charlotte ไว้ solo",
            gain: ["Charlotte solo sex scenes", "Bodyguard quest available"],
            lose: ["Anna + Charlotte 3some", "Pool photos กับ Anna"],
            lock: ["Harem Ending", "Anna joining yacht"]
          },
          {
            id: "anna-route",
            label: "Anna Route (Charlotte share)",
            icon: "🛥️",
            color: "#ff3d8c",
            tag: "share",
            desc: "ทำ anal กับ Charlotte บน Yacht วันจันทร์ → Anna join สัปดาห์ถัดไป",
            gain: [
              "Anna + Charlotte 3some on Yacht",
              "Charlotte invite ลง Basement",
              "Pool photos (3 variations)",
              "เปิดทาง Harem Ending"
            ],
            lose: ["Charlotte's solo intimacy variant"],
            lock: []
          }
        ]
      },
      {
        id: "charlotte-anna-followup-1",
        type: "step",
        day: "ทุกวัน",
        location: "Hallway",
        prereq: "charlotte-route-branch",
        action: "หลังจบเควส Charlotte → ไป Hallway (ตัวเลือกไม่สำคัญ)",
        note: "เลือก Anna Route ก่อน"
      },
      {
        id: "charlotte-anna-followup-2",
        type: "step",
        day: "ทุกวัน",
        location: "Garage",
        prereq: "charlotte-anna-followup-1",
        action: "วันถัดไป — ไป Garage",
        note: ""
      },
      {
        id: "charlotte-anna-followup-3",
        type: "step",
        day: "ทุกวัน",
        location: "Anna's room",
        prereq: "charlotte-anna-followup-2",
        action: "ลงห้อง Anna · ตัวเลือกไม่สำคัญจนกว่า Charlotte จะบอก 'it's taking forever'",
        note: ""
      },
      {
        id: "charlotte-anna-followup-4",
        type: "step",
        day: "ทุกวัน",
        location: "Anna's room",
        prereq: "charlotte-anna-followup-3",
        action: "บอก Charlotte ว่า Anna ต้องการให้เธอ 'entertain her' → trigger ฉาก",
        dialogue: [
          "✓ \"needs you to entertain her\" — trigger 3some scene"
        ],
        note: "Key dialogue choice"
      },
      {
        id: "charlotte-anna-followup-5",
        type: "step",
        day: "ทุกวัน",
        location: "Hallway",
        prereq: "charlotte-anna-followup-4",
        action: "กลับไป Hallway → จบเควส",
        note: ""
      },
      {
        id: "charlotte-bodyguard-1",
        type: "step",
        day: "จันทร์",
        location: "ห้าง",
        prereq: "charlotte-yacht",
        action: "ไปห้างวันจันทร์ — Charlotte ถูก businessman คุกคาม",
        dialogue: [
          "○ \"You know someone that can be her bodyguard\" — จบเหมือนกัน",
          "○ \"You can be her bodyguard\" — จบเหมือนกัน"
        ],
        note: "ต้องจบเควส Phoenix ก่อน"
      },
      {
        id: "charlotte-bodyguard-2",
        type: "step",
        day: "ทุกวัน",
        location: "Gym",
        prereq: "charlotte-bodyguard-1",
        action: "วันถัดไป — ไป Gym ขอ Phoenix เป็น bodyguard ของ Charlotte",
        note: ""
      },
      {
        id: "charlotte-bodyguard-3",
        type: "step",
        day: "ทุกวัน",
        location: "Entrance",
        prereq: "charlotte-bodyguard-2",
        action: "ไป Entrance เจอทั้งคู่",
        note: ""
      },
      {
        id: "charlotte-bodyguard-4",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "charlotte-bodyguard-3",
        action: "ไป Mall → ฉาก Phoenix ทำงาน bodyguard · หลังจากนี้เจอทั้งคู่ที่ Mall's Boutique (วันใดก็ได้) + Yacht (วันจันทร์)",
        note: ""
      },
      {
        id: "charlotte-pool",
        type: "step",
        day: "สุ่ม",
        location: "Pool ที่บ้าน",
        prereq: "charlotte-route-branch",
        action: "หลังเลือก Anna Route → มี chance เจอ Anna + Charlotte ที่ pool บ้าน → ถ่ายภาพ (3 variations)",
        note: ""
      }
    ]
  },

  // ============================================================
  // MALE / FAMILY
  // ============================================================
  josef: {
    id: "josef",
    name: "Josef",
    portrait: "portraits/josef.png",
    category: "male",
    tags: ["share", "ntr"],
    intro: "พ่อของ Adrian อยู่ในบ้าน — เลือกได้ระหว่าง kick ออก หรือให้อยู่และ share Anna · มี 2 วิธี: Entrance Method และ Isabella Method",
    steps: [
      {
        id: "josef-1",
        type: "step",
        day: "ศุกร์",
        location: "Entrance",
        prereq: "anna-3",
        action: "หลัง Anna 3 hearts → Josef ปรากฏที่ Entrance วันศุกร์ · ให้เบียร์ 2 ครั้ง",
        note: ""
      },
      {
        id: "josef-2",
        type: "step",
        day: "ศุกร์",
        location: "Entrance",
        prereq: "josef-1",
        action: "เพิ่ม Anna ถึง 4 hearts · ให้เบียร์ครั้งที่ 3 → cutscene",
        dialogue: [
          "✓ \"Anna and I are running a Starmaker page\" — trigger decision"
        ],
        note: ""
      },
      {
        id: "josef-route-branch",
        type: "branch",
        title: "Josef Stay or Leave",
        warning: "ตัดสินใจสุดท้าย · กระทบ Harem ending",
        prereq: "josef-2",
        options: [
          {
            id: "leave",
            label: "Josef Leave (Entrance)",
            icon: "🚪",
            color: "#888",
            tag: "romance",
            desc: "✓ \"You're a loser … It would be best if you just leave\"",
            gain: [
              "Anna ให้กุญแจ Master Bedroom",
              "Master Bedroom Anna scene",
              "เปิดทาง Harem Ending"
            ],
            lose: ["Josef share scenes", "Holiday Josef scenes ปกติ"],
            lock: ["Anna Sharing with Josef"]
          },
          {
            id: "stay-share",
            label: "Josef Stay + Anna Sharing",
            icon: "🤝",
            color: "#b026ff",
            tag: "share",
            desc: "ตัวเลือกอื่นที่ไม่ใช่ leave · เริ่ม Anna sharing",
            gain: [
              "Hallway Anna + Josef scene",
              "Master Bedroom sharing sessions (random days)",
              "Friday Gaming under-table BJ variant",
              "Holiday share scenes"
            ],
            lose: ["Anna solo Master Bedroom scene"],
            lock: ["Harem Ending"]
          }
        ]
      },
      {
        id: "josef-isabella-method",
        type: "step",
        day: "ศุกร์",
        location: "Entrance",
        prereq: "josef-1",
        action: "ทางเลือก: หลัง share Isabella → ไปเจอ Josef ที่ Entrance · ตอบ dialogue chain เพื่อเริ่ม Anna sharing",
        dialogue: [
          "✓ \"Yeah, it was pretty hot, right?\" — Dialogue 1 (เพื่อ Stay + Anna sharing)",
          "✓ \"Everyone involved clearly enjoyed it.\" — Dialogue 2 option A",
          "✓ \"You are overthinking the situation, it was just sex.\" — Dialogue 2 option B",
          "✓ \"Maybe we can sandwich some more asses?\" — Dialogue 2 option C",
          "○ \"Yeah. We went too far.\" — Josef Stay แต่ไม่เริ่ม sharing",
          "✗ \"You should tell ...\" — Josef Leave (ไม่ใช้ isabella method ก็ leave ได้)"
        ],
        note: "ทางเลือกแทน Entrance Method"
      },
      {
        id: "josef-stay-1",
        type: "step",
        day: "ทุกวัน",
        location: "Hallway",
        prereq: "josef-route-branch",
        action: "Stay route — กลับเข้าบ้านไปที่ Hallway เจอ Anna + Josef",
        note: "ทำหลังเลือก Stay route"
      },
      {
        id: "josef-stay-2",
        type: "step",
        day: "ทุกวัน",
        location: "Adrian's room",
        prereq: "josef-stay-1",
        action: "จบ Adrian Sharing Route ก่อน",
        note: "ดู adrian-sharing-*"
      },
      {
        id: "josef-stay-3",
        type: "step",
        day: "พฤหัส",
        location: "2nd floor",
        prereq: "josef-stay-2",
        action: "วันพฤหัสบดี — ขึ้นบนชั้น 2 รับ hiking invitation (optional)",
        note: ""
      },
      {
        id: "josef-stay-4",
        type: "step",
        day: "ทุกวัน",
        location: "Josef's office (2nd floor)",
        prereq: "josef-stay-3",
        action: "ขึ้นบนชั้น 2 → เข้า Josef's office → คุยเรื่อง future plans → ได้กุญแจ Master bedroom",
        note: ""
      },
      {
        id: "josef-stay-5",
        type: "step",
        day: "สุ่ม",
        location: "Master Bedroom",
        prereq: "josef-stay-4",
        action: "Random days — Josef เชิญ MC ไป Master bedroom เพื่อ sharing session · บางวัน Josef+Anna+Adrian อยู่ด้วยกัน",
        note: ""
      },
      {
        id: "josef-leave-1",
        type: "step",
        day: "ทุกวัน",
        location: "ครัว",
        prereq: "josef-route-branch",
        action: "Leave route — ไปเจอ Anna ที่ Kitchen → เธอให้กุญแจ Master bedroom",
        note: ""
      },
      {
        id: "josef-leave-2",
        type: "step",
        day: "ทุกวัน",
        location: "Adrian's room",
        prereq: "josef-leave-1",
        action: "ขึ้นไปห้อง Adrian บอกเขาเรื่อง Josef",
        dialogue: [
          "✗ \"Tell the truth about Josef\" — gaming with Adrian จะหายไป",
          "✓ Soft lie / ไม่ระบุ — รักษา gaming option"
        ],
        note: "⚠️ ถ้าบอกความจริง → gaming with Adrian จะหายไป"
      },
      {
        id: "josef-leave-3",
        type: "step",
        day: "ทุกวัน",
        location: "Master Bedroom",
        prereq: "josef-leave-2",
        action: "ไป Master Bedroom สำหรับฉาก Anna",
        note: ""
      }
    ]
  },

  adrian: {
    id: "adrian",
    name: "Adrian",
    portrait: "portraits/adrian.png",
    category: "male",
    tags: ["share", "ntr", "trait-unlock"],
    intro: "ลูกของ Josef — 3 routes: Leave / Share / No-Share · Sharing Route = แชร์ Anna กับเขา (จำเป็นสำหรับ Harem)",
    steps: [
      {
        id: "adrian-1",
        type: "step",
        day: "ทุกวัน",
        location: "Adrian's room",
        prereq: "anna-1",
        action: "หลังเห็นบทสนทนา Josef + Adrian → ไปห้อง Adrian · เลือกให้อยู่หรือออก (ไม่ออกจริงๆ จนถึง ending)",
        note: ""
      },
      {
        id: "adrian-2",
        type: "step",
        day: "ทุกวัน",
        location: "Garage",
        prereq: "adrian-1",
        action: "Adrian มาเจอ MC ที่ Garage ขอความช่วยเหลือเรื่องผู้หญิง",
        note: ""
      },
      {
        id: "adrian-mall",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "adrian-2",
        action: "ไปห้าง — mini events คุยกับสาวๆ กับ Adrian",
        note: "END OF QUEST (1.8E)"
      },
      {
        id: "adrian-injector",
        type: "step",
        day: "พฤหัส",
        location: "Tech Store → Adrian's computer",
        prereq: "adrian-2",
        action: "ได้ Hacker trait (จาก Samantha) → ไป Tech Store ซื้อ Injector → ใช้ที่คอมพิวเตอร์ของ Adrian วันพฤหัสบดี · บอก Anna เรื่อง Adrian",
        note: "trait:Hacker"
      },
      {
        id: "adrian-route-branch",
        type: "branch",
        title: "เลือก Route — Stay friend / Share Alice / Send to Japan",
        warning: "ตัดสินใจกับ Anna หลัง injector",
        prereq: "adrian-injector",
        options: [
          {
            id: "share",
            label: "Sharing Route (Anna share)",
            icon: "🍆",
            color: "#b026ff",
            tag: "share",
            desc: "✓ \"Seduce Adrian\" → seduce 4 วันศุกร์ → Beach + Pool sharing scenes",
            gain: [
              "Adrian + Anna 3some scenes",
              "Beach sharing",
              "Gaming Tuesday 2.0",
              "Friday gaming + Anna BJ under table",
              "เปิดทาง Japan vacation (share Anna unlock)"
            ],
            lose: ["Solo Anna scenes บางอัน"],
            lock: []
          },
          {
            id: "no-share",
            label: "No-Sharing Route",
            icon: "🛡️",
            color: "#3da9ff",
            tag: "romance",
            desc: "✓ \"Nothing at all. I'm sure he won't snitch\" (บอก Anna)",
            gain: ["Anna ทั้งหมดเก็บไว้ MC", "Friendship + Necromancer mini ตอน MC's Birthday"],
            lose: ["Adrian sharing scenes ทั้งหมด"],
            lock: ["Teacher Outfit / Adrian basement scene"]
          },
          {
            id: "leave",
            label: "Leave Route (Send to Japan)",
            icon: "✈️",
            color: "#ff3d8c",
            tag: "marriage",
            desc: "เก็บเงิน 💰 $20,000 → ให้ Adrian ที่ห้องของเขา · ออกตอน endings เท่านั้น",
            gain: ["จำเป็นสำหรับ Harem Ending"],
            lose: ["Adrian sharing content ทั้งหมดถ้าเลือกเดี่ยว"],
            lock: ["Adrian sharing scenes ใหม่หลังออก"]
          }
        ]
      },
      {
        id: "adrian-sharing-1",
        type: "step",
        day: "ศุกร์",
        location: "Adrian's room",
        prereq: "adrian-route-branch",
        action: "(Sharing) บอก Anna 'seduce Adrian' → ไปห้อง Adrian 4 วันศุกร์ต่างกันเพื่อช่วย Anna seduce",
        dialogue: [
          "✓ \"Seduce Adrian\" — เริ่ม Sharing Route (บอก Anna)",
          "✗ \"Nothing at all. I'm sure he won't snitch\" — No-Sharing Route"
        ],
        note: "4 วันศุกร์ติดต่อกัน"
      },
      {
        id: "adrian-sharing-2",
        type: "step",
        day: "อังคาร",
        location: "Toilet",
        prereq: "adrian-sharing-1",
        action: "วันอังคารถัดไปหลัง seduction ครั้งที่ 4 → ไปห้องน้ำ",
        note: ""
      },
      {
        id: "adrian-sharing-3",
        type: "step",
        day: "อังคาร",
        location: "Beach",
        prereq: "adrian-sharing-2",
        action: "วันอังคาร — ไป Beach แชร์ Anna กับ Adrian (ดู sex scenes ทั้งคู่)",
        note: ""
      },
      {
        id: "adrian-sharing-4",
        type: "step",
        day: "จันทร์",
        location: "Pool (บ้าน)",
        prereq: "adrian-sharing-3",
        action: "วันจันทร์ — ไป Pool ถ่ายภาพ Anna (กด speech bubble ขวาล่าง)",
        note: ""
      },
      {
        id: "adrian-sharing-5",
        type: "step",
        day: "ทุกวันยกเว้นพฤหัส",
        location: "Adrian's room",
        prereq: "adrian-sharing-4",
        action: "ไปห้อง Adrian ทุกวัน (ยกเว้นพฤหัสบดี) เพื่อโน้มน้าวให้ progress",
        note: ""
      },
      {
        id: "adrian-sharing-6",
        type: "step",
        day: "อังคาร",
        location: "Adrian's room",
        prereq: "adrian-sharing-5",
        action: "หลังโน้มน้าวสำเร็จ → Anna จะมาห้อง Adrian วันอังคาร",
        note: ""
      },
      {
        id: "adrian-sharing-7",
        type: "step",
        day: "อังคาร",
        location: "Adrian's room",
        prereq: "adrian-sharing-6",
        action: "Gaming with Adrian → trigger 'Gaming Tuesday 2.0' · Friday Gaming with Anna: BJ ใต้โต๊ะ (solo/share) หรือ fuck Anna (เชิญ Adrian)",
        note: "Final sharing milestone"
      },
      {
        id: "adrian-samantha-share-1",
        type: "step",
        day: "อังคาร",
        location: "Beach",
        prereq: "adrian-sharing-7",
        action: "Samantha Share: วันอังคาร — ไปชายหาด → Samantha จะอยู่ที่นั่น",
        note: "ต้องจบ Ken's Samantha Route"
      },
      {
        id: "adrian-samantha-share-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "adrian-samantha-share-1",
        action: "ไปห้าง — เจอ Adrian + Samantha",
        note: ""
      },
      {
        id: "adrian-samantha-share-3",
        type: "step",
        day: "ทุกวัน",
        location: "Ken's house",
        prereq: "adrian-samantha-share-2",
        action: "กลับไปบ้าน Ken — บอกว่าควรเชิญ Adrian",
        note: ""
      },
      {
        id: "adrian-samantha-share-4",
        type: "step",
        day: "ทุกวัน",
        location: "Adrian's room",
        prereq: "adrian-samantha-share-3",
        action: "ไปห้อง Adrian เชิญว่ายน้ำ (ทำซ้ำได้ — ต้องเชิญทุกครั้ง)",
        note: ""
      },
      {
        id: "adrian-samantha-share-5",
        type: "step",
        day: "ทุกวัน",
        location: "Public Pool",
        prereq: "adrian-samantha-share-4",
        action: "ไป Public Pool",
        note: ""
      },
      {
        id: "adrian-samantha-share-6",
        type: "step",
        day: "ทุกวัน",
        location: "Samantha's room",
        prereq: "adrian-samantha-share-5",
        action: "ไปห้อง Samantha",
        note: ""
      },
      {
        id: "adrian-teacher",
        type: "step",
        day: "ทุกวัน",
        location: "Basement",
        prereq: "adrian-sharing-7",
        action: "หลังจบ sharing route ของ Adrian + Josef → เลือก Teacher Outfit ที่ studio → trigger ฉาก Adrian มา basement",
        note: ""
      }
    ]
  },

  // ============================================================
  // KEN / SAMANTHA
  // ============================================================
  ken: {
    id: "ken",
    name: "Ken",
    portrait: "portraits/ken.png",
    category: "male",
    tags: ["share", "quest-gateway"],
    intro: "สามี Samantha — เควสผูกกับ Samantha · เป็น gateway สำหรับ Adrian sharing (Hacker trait)",
    steps: [
      {
        id: "ken-1",
        type: "step",
        day: "ทุกวัน",
        location: "Starmaker → ครัว",
        prereq: "anna-2",
        action: "Anna 2 hearts → email Ken เข้ามา · คลิก email → เจอ Anna ในครัวเริ่มเควส",
        note: "⚠️ ห้ามบอก Anna ว่า Ken เป็น scam — lock Anna sharing route"
      },
      {
        id: "ken-2",
        type: "step",
        day: "ทุกวัน",
        location: "Ken's house (Sunridge)",
        prereq: "ken-1",
        action: "ไปบ้าน Ken ที่ Sunridge → คุย → เข้าไปในบ้านให้ที่อยู่",
        note: "⚠️ ห้ามบอก Ken ว่า Anna ไม่ว่าง — route ปิด"
      },
      {
        id: "ken-3",
        type: "step",
        day: "พฤหัส",
        location: "Entrance",
        prereq: "ken-2",
        action: "เจอ Ken ที่ Entrance บ้านเรา — ตัวเลือก keep-in-touch (ไม่ใช่ sharing decision จริง)",
        dialogue: [
          "✓ \"start the sharing route\" — แนะนำ (ยืดหยุ่นกว่า)",
          "○ ตัวเลือกอื่น (ยังคงคุยได้ทีหลัง)"
        ],
        note: "ไม่ใช่ sharing decision จริง — sharing decision อยู่ตอน Ken บอก virgin"
      },
      {
        id: "ken-4",
        type: "step",
        day: "จันทร์/พุธ/พฤหัส",
        location: "Ken's house",
        prereq: "ken-3",
        action: "ไปบ้าน Ken 3 ครั้ง (วันจันทร์/พุธ/พฤหัส) → Ken มอบหมายให้ MC ซื้อ groceries ส่งให้ทุกสัปดาห์",
        note: "หลังครบ 3 ครั้ง → Ken ขอ groceries เป็น recurring task ทุกสัปดาห์"
      },
      {
        id: "ken-virgin-reveal",
        type: "step",
        day: "จันทร์/พุธ/พฤหัส",
        location: "Ken's house",
        prereq: "samantha-beach",
        action: "หลังมี sex กับ Samantha (จาก samantha-beach) → ไปบ้าน Ken วันจ/พ/พฤ → Ken เผยตัวว่าเป็น Virgin → trigger route decision",
        note: "ต้องทำ Samantha's Beach quest ก่อน (samantha-beach) ถึงจะ trigger virgin reveal"
      },
      {
        id: "ken-route-branch",
        type: "branch",
        title: "เลือก Sharing — Anna หรือ Samantha",
        warning: "ตัดสินใจตอน Ken บอกเป็น virgin",
        prereq: "ken-virgin-reveal",
        options: [
          {
            id: "anna-route",
            label: "Anna Route",
            icon: "💍",
            color: "#ff3d8c",
            tag: "share",
            desc: "ใช้ Anna sharing กับ Ken (ต้อง Anna 4 hearts)",
            gain: ["เชิญ Ken ลง Basement", "Milf Swap @ Starcon (ต้อง raw studio)"],
            lose: ["Samantha sex scenes deep"],
            lock: []
          },
          {
            id: "samantha-route",
            label: "Samantha Route",
            icon: "🏊",
            color: "#3da9ff",
            tag: "share",
            desc: "แสดงรูป Samantha ให้ Ken ทันที · ฝึก Public Pool",
            gain: [
              "Samantha sex + ถ่ายภาพ",
              "Beach training (Trophy TRAINING)",
              "Adrian joins at Public Pool",
              "Milf Swap @ Starcon"
            ],
            lose: ["Anna-Ken basement scene"],
            lock: []
          }
        ]
      }
    ]
  },

  samantha: {
    id: "samantha",
    name: "Samantha",
    portrait: "portraits/samantha.png",
    category: "peak",
    tags: ["share", "trait-unlock", "quest-gateway"],
    intro: "ภรรยา Ken — Hacker minigame ให้ Hacker trait (key สำหรับ Adrian sharing)",
    steps: [
      {
        id: "samantha-1",
        type: "step",
        day: "อังคาร/ศุกร์",
        location: "Samantha's house",
        prereq: "ken-3",
        action: "1000 subscribers + Ken ปลดล็อก → ไปบ้าน Samantha วันอังคาร/ศุกร์ ทำ Hacker minigame",
        note: "subs:1000"
      },
      {
        id: "samantha-hacker",
        type: "step",
        day: "อังคาร/ศุกร์",
        location: "Samantha's house",
        prereq: "samantha-1",
        action: "ทำ Hacker minigame 5 ครั้ง (game name decoder: MSS FFCT=Mass Effect, TH SMS=The Sims ฯลฯ) → ได้ Hacker trait",
        note: "trait:Hacker · ใช้ทำ Injector → Adrian sharing"
      },
      {
        id: "samantha-beach",
        type: "step",
        day: "จันทร์",
        location: "Beach → บ้าน",
        prereq: "samantha-hacker",
        action: "หลัง minigame ครั้งที่ 3 → เธอเชิญไป Beach · เจอที่ Beach วันจันทร์ + interact 3 ครั้ง · เจอที่บ้านอังคาร/ศุกร์ → ถ่ายภาพ 3 ครั้ง → มี sex ได้",
        note: ""
      },
      {
        id: "samantha-friday-gaming",
        type: "step",
        day: "ศุกร์",
        location: "Samantha's bedroom",
        prereq: "samantha-beach",
        action: "ไปห้องนอน Samantha วันศุกร์ → 'play' videogames · 2 ตัวเลือก: BJ under table (solo/Ken share) หรือ Sex (ต้องเชิญ Adrian)",
        note: "Sex variant ต้อง Adrian sharing"
      }
    ]
  },

  // ============================================================
  // PEAK CITY
  // ============================================================
  amelia: {
    id: "amelia",
    name: "Amelia",
    portrait: "portraits/amelia.png",
    category: "peak",
    tags: ["romance", "marriage"],
    intro: "เจ้าของคาเฟ่ — ต้อง Fit + Athlete trait สำหรับฉากผู้ใหญ่",
    steps: [
      {
        id: "amelia-1",
        type: "step",
        day: "ทุกวัน",
        location: "Amelia's Cafe",
        prereq: null,
        action: "เลือก 'Work' ตอนตื่น → ไปทำงานคาเฟ่ 3 ครั้ง (tower defense minigame)",
        note: "ซื้อ towers ดีกว่าจาก Tasha"
      },
      {
        id: "amelia-2",
        type: "step",
        day: "พุธ",
        location: "บ้าน MC",
        prereq: "amelia-1",
        action: "เลือก Amelia route → เชิญเธอมาบ้านเช้าวันพุธ 3 ครั้ง",
        note: "⚠️ ไม่มี sex จนกว่าจะมี Fit + Athlete (Phoenix)"
      },
      {
        id: "amelia-3",
        type: "step",
        day: "พุธ",
        location: "บ้าน MC",
        prereq: "amelia-2",
        action: "ฉาก sex หลังเชิญมาบ้านวันพุธครบ 3 ครั้ง",
        note: "trait:Athlete trait:Fit"
      },
      {
        id: "amelia-beach",
        type: "step",
        day: "ศุกร์",
        location: "Beach",
        prereq: "amelia-3",
        action: "ไป Beach เจอ Amelia · ฉาก Beach",
        note: ""
      },
      {
        id: "amelia-4",
        type: "step",
        day: "ทุกวัน",
        location: "Amelia's Cafe",
        prereq: "amelia-beach",
        action: "ไปทำงานคาเฟ่ — จบ Amelia ending",
        note: "Marriage available"
      },
      {
        id: "amelia-farm",
        type: "step",
        day: "พุธ",
        location: "Farm",
        prereq: "amelia-4",
        action: "เชิญ Amelia ไป Farm หลังจบเควส · ใส่ Cowprint Outfit (1 Milky Coin) · 30% chance เจอเธอใส่แค่ apron ที่คาเฟ่",
        note: ""
      }
    ]
  },

  gabriel: {
    id: "gabriel",
    name: "Gabriel",
    portrait: "portraits/gabriel.png",
    category: "male",
    tags: ["quest-gateway", "trait-unlock", "locked-couple"],
    intro: "Photography mentor — ให้ trait Photography Enthusiast → Aspiring → Professional · คู่กับ Haniya (ห้าม steal)",
    steps: [
      {
        id: "gabriel-1",
        type: "step",
        day: "อังคาร",
        location: "Gabriel's house (Oakmont)",
        prereq: "anna-1",
        action: "เช็ค email เรื่องเรียน photography · ไปบ้าน Gabriel วันอังคาร 3 ครั้ง → ได้ Photography Enthusiast trait",
        note: "trait:Photography Enthusiast"
      },
      {
        id: "gabriel-2",
        type: "step",
        day: "พฤหัส",
        location: "Mall → Kate's house",
        prereq: "gabriel-1",
        action: "ไป Mall คุย Kate ขอให้เป็นนางแบบ · วันพฤหัสบดี — ไปบ้าน Kate ที่ The Line ขอถ่ายภาพ",
        note: "ไม่ต้องจ่ายถ้าไม่กด 'Here's your payment'"
      },
      {
        id: "gabriel-3",
        type: "step",
        day: "ทุกวัน",
        location: "Bar",
        prereq: "gabriel-2",
        action: "ทันทีหลังถ่ายภาพ → ไป Bar คุยกับ Kate",
        note: ""
      },
      {
        id: "gabriel-park",
        type: "step",
        day: "พฤหัส",
        location: "Park",
        prereq: "gabriel-3",
        action: "อีกสัปดาห์ — คุยกับ Kate ที่ Park วันพฤหัสบดี",
        note: ""
      },
      {
        id: "gabriel-beach",
        type: "step",
        day: "พฤหัส",
        location: "Beach",
        prereq: "gabriel-park",
        action: "คุยกับ Kate ที่ Beach วันพฤหัสบดี",
        note: ""
      },
      {
        id: "gabriel-kate-photo",
        type: "step",
        day: "ทุกวัน",
        location: "Kate's house",
        prereq: "gabriel-beach",
        action: "กลับไปบ้าน Kate ขอถ่ายภาพอีกครั้ง",
        note: ""
      },
      {
        id: "gabriel-4",
        type: "step",
        day: "อังคาร",
        location: "Gabriel's house",
        prereq: "gabriel-kate-photo",
        action: "กลับไป Gabriel แสดงผลงาน → ได้ Aspiring Photographer trait · ไปอีกครั้งวันอังคาร → ได้ Professional Photographer trait",
        note: "trait:Professional Photographer"
      },
      {
        id: "gabriel-haniya",
        type: "step",
        day: "ทุกวัน",
        location: "Mall's Boutique / Park",
        prereq: "gabriel-4",
        action: "หลังจบ photography quest + 'test' กับพวกเขา (share route) → เจอ Gabriel + Haniya ที่ Mall's Boutique หรือ Park (2 ฉากต่างกัน)",
        note: "⚠️ ไม่มี steal route หรือ solo content — locked couple"
      }
    ]
  },

  kate: {
    id: "kate",
    name: "Kate",
    portrait: "portraits/kate.png",
    category: "peak",
    tags: ["romance", "marriage"],
    intro: "Model จาก Gabriel quest · มี marriage ending ราคา 💰 $500,000 · Shrine Assistant + DnD unit",
    steps: [
      {
        id: "kate-1",
        type: "step",
        day: "พฤหัส",
        location: "Kate's house (The Line)",
        prereq: "gabriel-4",
        action: "หลัง Aspiring Photographer trait → กลับไปร้านในห้าง · วันพฤหัสบดี — เจอที่บ้าน",
        note: "trait:Aspiring Photographer"
      },
      {
        id: "kate-2",
        type: "step",
        day: "พฤหัส",
        location: "Beach / Park / Bar",
        prereq: "kate-1",
        action: "รูปไม่ดี → เจอ Kate 3 วันพฤหัสบดีที่ Beach, Park, Bar (สุ่มลำดับ)",
        note: ""
      },
      {
        id: "kate-3",
        type: "step",
        day: "พฤหัส",
        location: "Kate's house → Mall",
        prereq: "kate-2",
        action: "วันพฤหัสบดีถัดไป → ถ่ายภาพอีกครั้ง (เธอยิ้ม) · เยี่ยมร้านในห้าง · เลือก ending → เธอเล่าเรื่องปู่ย่า",
        note: ""
      },
      {
        id: "kate-marriage",
        type: "step",
        day: "พฤหัส",
        location: "Kate's house",
        prereq: "kate-3",
        action: "อีกสัปดาห์วันพฤหัสบดี → ไปบ้านเธอ → ให้ 💰 $500,000 → Kate ending (marriage)",
        note: "💰 $500,000 · Marriage ending"
      },
      {
        id: "kate-shrine",
        type: "step",
        day: "ทุกวัน",
        location: "Temple (Evergreen)",
        prereq: "kate-marriage",
        action: "หลังจบเควส → Temple เห็นคุยกับ Zhen เรื่อง shrine spirits · ทำ Spirit hunt minigame 3-5 ครั้งเลือก Kate เป็น assistant",
        note: "Shrine Assistant"
      }
    ]
  },

  alice: {
    id: "alice",
    name: "Alice",
    portrait: "portraits/alice.png",
    category: "peak",
    tags: ["share", "steal-target", "ntr"],
    intro: "Goth girl เจอที่ church — Adrian พบเธอก่อน · มี Steal vs Share branch (กระทบ DnD unit)",
    steps: [
      {
        id: "alice-1",
        type: "step",
        day: "ทุกวัน",
        location: "Church → Adrian's room",
        prereq: null,
        action: "ไป Church 3 ครั้ง · ขึ้นไปห้อง Adrian เจอ Alice",
        note: ""
      },
      {
        id: "alice-route-branch",
        type: "branch",
        title: "เลือก Route — Steal vs Share (with Adrian)",
        warning: "Steal ตอนแรก = Alice ไม่อยู่ใน DnD minigame · เปลี่ยน steal ทีหลังได้",
        prereq: "alice-1",
        options: [
          {
            id: "steal",
            label: "Steal from Adrian",
            icon: "🏴",
            color: "#b026ff",
            tag: "share",
            desc: "เก็บ Alice ไว้ MC · ⚠️ ถ้า steal ที่นี่ — Alice จะไม่อยู่ใน DnD",
            gain: [
              "Alice solo Adrian's room วันพุธ",
              "Beach 50% swap with Isabella วันพฤหัส",
              "Club minigame scenes ทำซ้ำ"
            ],
            lose: ["Alice as DnD party member", "Adrian share scenes"],
            lock: []
          },
          {
            id: "share",
            label: "Share with Adrian",
            icon: "🤝",
            color: "#3da9ff",
            tag: "share",
            desc: "Adrian มี Alice ด้วย · จำเป็นสำหรับ Japan vacation unlock (1 ใน 3 shares)",
            gain: [
              "Alice + Adrian วันพุธ",
              "Friday Church 'look for Alice with Adrian'",
              "Japan vacation unlock contribution"
            ],
            lose: ["Solo Alice exclusive scenes"],
            lock: []
          }
        ]
      },
      {
        id: "alice-club",
        type: "step",
        day: "ทุกวัน",
        location: "Club",
        prereq: "alice-route-branch",
        action: "ไป Club → ถูกไล่ออก",
        note: ""
      },
      {
        id: "alice-kate",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "alice-club",
        action: "ไป Mall ขอ Kate สอน Urban Linguistic (💰 $2000)",
        note: "trait:Urban Linguistic · 💰 $2,000"
      },
      {
        id: "alice-bet",
        type: "step",
        day: "ทุกวัน",
        location: "Club",
        prereq: "alice-kate",
        action: "กลับ Club — ตอบ 'Bet' เพื่อเข้าได้",
        dialogue: [
          "✓ \"Bet\" — ตอบเข้า club สำเร็จ"
        ],
        note: ""
      },
      {
        id: "alice-minigame",
        type: "step",
        day: "ทุกวัน",
        location: "Club",
        prereq: "alice-bet",
        action: "ทำ Alice minigame 3 ครั้ง — แต่ละครั้งฉากต่างกัน: Thighjob / BJ / Bathroom invitation",
        note: "หลังจบ minigame ถ้าเคย share ตอนแรก → เปลี่ยนเป็น steal ได้ (steal ที่นี่ Alice ยังอยู่ใน DnD)"
      },
      {
        id: "alice-toilet",
        type: "step",
        day: "ทุกวัน",
        location: "Toilet",
        prereq: "alice-minigame",
        action: "เจอ Alice ที่ Toilet เพื่อฉาก",
        note: ""
      },
      {
        id: "alice-halloween",
        type: "step",
        day: "Halloween",
        location: "Upstairs → Master room → Entrance",
        prereq: "alice-toilet",
        action: "Halloween: Upstairs Alice แต่ ghost → Master room ฉากใหม่ · ถ้า share Anna+Josef → Josef เข้ามา (เลือกไล่/join) · Entrance secret scene",
        note: ""
      }
    ]
  },

  norah: {
    id: "norah",
    name: "Norah",
    portrait: "portraits/norah.png",
    category: "peak",
    tags: ["romance"],
    intro: "เพื่อนของ Alice — ฉากสั้นๆ ที่ Pool และ Church · ต้อง lewd stat สูง",
    steps: [
      {
        id: "norah-1",
        type: "step",
        day: "ทุกวัน",
        location: "Pool",
        prereq: "alice-1",
        action: "เจอ Norah ครั้งแรกพร้อม Alice · ไป Pool — มี chance เจอ Norah",
        note: ""
      },
      {
        id: "norah-2",
        type: "step",
        day: "ทุกวัน",
        location: "Pool / Church",
        prereq: "norah-1",
        action: "หลังเจอ → repeat encounters · ⚠️ ต้องมี lewd stat สูง · Church มี chance เจอกับ Alice → trigger ฉาก",
        dialogue: [
          "✓ \"Look for Norah\" — encounter option"
        ],
        note: ""
      }
    ]
  },

  tristan: {
    id: "tristan",
    name: "Tristan",
    portrait: "portraits/tristan.png",
    category: "mentor",
    tags: ["quest-gateway", "trait-unlock"],
    intro: "Heavenly Husband mentor — ให้ trait Heavenly Husband + Trophy FRIEND · ใช้สำหรับ Himari",
    steps: [
      {
        id: "tristan-1",
        type: "step",
        day: "พุธ",
        location: "Mall",
        prereq: null,
        action: "1000 subs → หา Tristan ที่ห้าง · ชนะ dispute โดยตอบถูก 2/3 (Round 1)",
        dialogue: [
          "✓ \"Who are you\" — ถูก",
          "✓ \"You only go for younger women because they are more vulnerable\" — ถูก",
          "✓ \"Lonely being the keyword here\" — ถูก"
        ],
        note: "subs:1000 · ตอบถูก 2/3"
      },
      {
        id: "tristan-2",
        type: "step",
        day: "พุธ",
        location: "Beach",
        prereq: "tristan-1",
        action: "คนละสัปดาห์ — หา Tristan ที่ Beach (Round 2)",
        dialogue: [
          "✓ \"I'm grown up enough that I don't need constant reassurance\" — ถูก",
          "✓ \"My role model is my …\" — ถูก",
          "✓ \"Jesus man get a grip\" — ถูก"
        ],
        note: ""
      },
      {
        id: "tristan-3",
        type: "step",
        day: "พุธ",
        location: "Downtown",
        prereq: "tristan-2",
        action: "ไปหา Tristan ที่ downtown · ใจดีกับเขา (Final)",
        dialogue: [
          "✗ \"Maybe you should just end it?\" — ห้ามเลือก",
          "✗ \"You could become a clown.\" — ห้ามเลือก",
          "✓ ตัวเลือกใจดีอื่นๆ"
        ],
        note: "⚠️ ห้ามเลือก 2 ตัวเลือกที่ marked ✗"
      },
      {
        id: "tristan-reward",
        type: "step",
        day: "ทุกวัน",
        location: "Garage",
        prereq: "tristan-3",
        action: "ครั้งถัดไปที่ MC จ่ายเงิน Frank ที่ Garage → Tristan ปรากฏช่วย → ได้ Heavenly Husband trait + Trophy FRIEND",
        note: "trait:Heavenly Husband"
      }
    ]
  },

  isabella: {
    id: "isabella",
    name: "Isabella",
    portrait: "portraits/isabella.png",
    category: "peak",
    tags: ["share", "pregnancy", "ntr"],
    intro: "ใช้ Isabella Method ให้ Josef ออก/แชร์ Anna · ตั้งครรภ์หลัง 3 sex (ไม่กระทบอะไร)",
    steps: [
      {
        id: "isabella-1",
        type: "step",
        day: "พฤหัส",
        location: "Josef's Office",
        prereq: "anna-4",
        action: "รายได้ 💰 $5k/วันขึ้นไป + Anna 4 hearts → เยี่ยม Josef ที่ Office วันพฤหัสบดี → เห็นคุยกับ Isabella",
        note: "💰 $5,000/day"
      },
      {
        id: "isabella-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "isabella-1",
        action: "ไปหา Isabella ที่ Mall",
        note: ""
      },
      {
        id: "isabella-hotel",
        type: "step",
        day: "พฤหัส",
        location: "Hotel",
        prereq: "isabella-2",
        action: "เยี่ยม Isabella ที่ Hotel วันพฤหัสบดี (ฉากแรก)",
        note: ""
      },
      {
        id: "isabella-3",
        type: "step",
        day: "ทุกวัน",
        location: "Josef's Office",
        prereq: "isabella-hotel",
        action: "เชิญ Josef share Isabella: ไป Office บอก 'I fucked her' + บอกที่จะหาเธอ",
        note: ""
      },
      {
        id: "isabella-4",
        type: "step",
        day: "พฤหัส",
        location: "Hotel / Beach",
        prereq: "isabella-3",
        action: "Sex 3 ครั้ง (กับ/ไม่กับ Josef) → ตั้งครรภ์ · หลังจากนั้นอยู่ที่ Beach วันพฤหัสบดี",
        note: "หลัง share → ไปเจอ Josef ที่ Entrance สำหรับ Isabella Method"
      }
    ]
  },

  liz: {
    id: "liz",
    name: "Liz",
    portrait: "portraits/liz.png",
    category: "peak",
    tags: ["share"],
    intro: "เพื่อนของ Anna ที่ Bar — 3some กับ Anna · Trophy NIGHT OUT",
    steps: [
      {
        id: "liz-1",
        type: "step",
        day: "อังคาร",
        location: "Bar",
        prereq: "anna-route-branch",
        action: "Anna 5 hearts → วันอังคาร Bar · Anna คุย Liz เชิญไป Hotel ที่ Downtown Streets",
        note: ""
      },
      {
        id: "liz-2",
        type: "step",
        day: "อังคาร",
        location: "Downtown Hotel",
        prereq: "liz-1",
        action: "3some กับ Anna + Liz → Trophy NIGHT OUT · หลังจากนั้น Liz พร้อมที่ Bar ทุกวันอังคาร",
        note: "Trophy NIGHT OUT"
      }
    ]
  },

  claudia: {
    id: "claudia",
    name: "Claudia",
    portrait: "portraits/claudia.png",
    category: "peak",
    tags: ["romance"],
    intro: "TV celebrity — เจอที่ Bar · ฉากสั้น",
    steps: [
      {
        id: "claudia-1",
        type: "step",
        day: "ทุกวัน",
        location: "Living room (TV)",
        prereq: null,
        action: "ดู TV อย่างน้อย 1 ครั้งเพื่อเห็น Claudia",
        note: ""
      },
      {
        id: "claudia-2",
        type: "step",
        day: "ทุกวัน",
        location: "Bar",
        prereq: "claudia-1",
        action: "ไป Bar — เธอมี chance ปรากฏ",
        dialogue: [
          "✓ \"I don't know who you are\" — เจอครั้งแรก",
          "✓ first choice (ทั้ง 2 ครั้ง) — 2 บทถัดไป"
        ],
        note: ""
      },
      {
        id: "claudia-3",
        type: "step",
        day: "ทุกวัน",
        location: "Bar",
        prereq: "claudia-2",
        action: "2 ฉากกับเธอที่ Bar · หลังจากนี้มี chance ปรากฏที่ Bar วันใดก็ได้ · ฉากทำซ้ำได้",
        note: ""
      }
    ]
  },

  chloe: {
    id: "chloe",
    name: "Chloe",
    portrait: "portraits/chloe.png",
    category: "peak",
    tags: ["romance"],
    intro: "Email invite หลัง Anna ถ่ายภาพกับ MC's penis ที่ basement",
    steps: [
      {
        id: "chloe-1",
        type: "step",
        day: "ทุกวัน",
        location: "Starmaker → Chloe's house (Oakmont)",
        prereq: "anna-3",
        action: "Anna ถ่ายภาพกับ MC's penis ที่ basement → email Chloe เข้ามา · เยี่ยมที่บ้าน Oakmont สัปดาห์ละ 1 ครั้ง",
        note: ""
      },
      {
        id: "chloe-2",
        type: "step",
        day: "พุธ",
        location: "Chloe's house",
        prereq: "chloe-1",
        action: "หลัง sex กับ Anna → ปลดล็อกฉากที่ 4 วันพุธ",
        note: ""
      }
    ]
  },

  phoenix: {
    id: "phoenix",
    name: "Phoenix",
    portrait: "portraits/phoenix.png",
    category: "peak",
    tags: ["share", "trait-unlock", "quest-gateway"],
    intro: "เทรนเนอร์ Gym — ให้ Fit + Athlete traits · จำเป็นสำหรับ Amelia, Harem ending · มี Anna sharing + River sharing",
    steps: [
      {
        id: "phoenix-fit",
        type: "step",
        day: "ทุกวัน",
        location: "Gym",
        prereq: null,
        action: "ไป Gym 5 ครั้ง + minigame ผ่าน (กด space ตอน hover บาร์สีเขียว) — 💰 $100/ครั้ง → Fit trait",
        note: "trait:Fit · 💰 $500"
      },
      {
        id: "phoenix-athlete",
        type: "step",
        day: "ทุกวัน",
        location: "Gym",
        prereq: "phoenix-fit",
        action: "Gym 5 ครั้ง minigame โดยไม่ผิดเลย — 💰 $500/ครั้ง → Athlete trait",
        note: "trait:Athlete · 💰 $2,500"
      },
      {
        id: "phoenix-route-branch",
        type: "branch",
        title: "Phoenix Sharing — Solo / Anna / River",
        warning: "ทำได้ทุก share ถ้า prereqs ครบ — แต่ละ share มีฉากแยก",
        prereq: "phoenix-athlete",
        options: [
          {
            id: "solo",
            label: "Solo (Gym only)",
            icon: "💪",
            color: "#888",
            tag: "romance",
            desc: "ไม่ share — ใช้ Phoenix แค่เป็น traits + Charlotte bodyguard",
            gain: ["Fit + Athlete traits", "Bodyguard quest"],
            lose: ["Anna+Phoenix sharing", "River+Phoenix sharing"],
            lock: ["Harem Ending (ต้อง Phoenix sharing)"]
          },
          {
            id: "anna-share",
            label: "Anna Sharing",
            icon: "🏋️",
            color: "#ff3d8c",
            tag: "share",
            desc: "Anna คุยที่ Hallway → เริ่ม sharing · ไป Gym วันจันทร์",
            gain: [
              "Anna + Phoenix sharing scenes",
              "เปิดทาง Harem Ending"
            ],
            lose: [],
            lock: []
          },
          {
            id: "river-share",
            label: "River Sharing",
            icon: "🏳️‍🌈",
            color: "#b026ff",
            tag: "share",
            desc: "ต้องจบ River + Tasha's Pen & Paper 3 ครั้ง + Lost Key",
            gain: [
              "Phoenix + River park's bathroom scene (RNG)",
              "Gloryhole interrupt scene"
            ],
            lose: [],
            lock: []
          }
        ]
      },
      {
        id: "phoenix-bodyguard",
        type: "step",
        day: "จันทร์",
        location: "Gym → Entrance → Mall",
        prereq: "phoenix-athlete",
        action: "หลังจบ Charlotte: วันจันทร์ห้าง Charlotte ถูกคุกคาม → วันถัดไป Gym ขอ Phoenix → Entrance → Mall ฉาก bodyguard · หลังจากนั้นเจอที่ Mall's Boutique + Yacht วันจันทร์",
        note: "ต้องจบ Charlotte ก่อน"
      }
    ]
  },

  // ============================================================
  // MARIO VILLA SAGA
  // ============================================================
  mario: {
    id: "mario",
    name: "Mario",
    portrait: "portraits/mario.png",
    category: "male",
    tags: ["rival", "share", "ntr"],
    intro: "Villain ของ Villa Saga — เริ่ม Katarina/Emma/Sofia/Cerise · เลือก Help Sofia (take down) หรือ Betray (side with Mario)",
    steps: [
      {
        id: "mario-1",
        type: "step",
        day: "ทุกวัน",
        location: "Garage → Mario's Office",
        prereq: null,
        action: "ไป Garage คุย Mario → เจอที่บ้านเขา · เยี่ยม Office ทำ minigame 3 ครั้ง",
        note: ""
      },
      {
        id: "mario-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-1",
        action: "Mario ขอ MC fuck Katarina (รายวัน)",
        dialogue: [
          "✗ NO ตอบปฏิเสธ — break quest!",
          "✓ ตกลง fuck Katarina (แม้เธอตกหลุมรัก MC แล้ว)"
        ],
        note: "⚠️ ห้ามตอบ NO — break quest!"
      },
      {
        id: "mario-detective-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-2",
        action: "Detective minigame Round 1 — ใช้ clear ถ้าไม่มี error",
        dialogue: [
          "✓ None — slot 1",
          "✓ Address — slot 2",
          "✓ Age — slot 3"
        ],
        note: "Round 1 answers"
      },
      {
        id: "mario-detective-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-detective-1",
        action: "Detective minigame Round 2",
        dialogue: [
          "✓ Income — slot 1",
          "✓ None — slot 2",
          "✓ Income — slot 3"
        ],
        note: "Round 2 answers"
      },
      {
        id: "mario-detective-3",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-detective-2",
        action: "Detective minigame Round 3",
        dialogue: [
          "✓ Profession — slot 1",
          "✓ None — slot 2",
          "✓ Name — slot 3"
        ],
        note: "Round 3 answers"
      },
      {
        id: "mario-katarina-meet",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-detective-3",
        action: "Mario ขอเจอ Katarina · เจอ 2 ครั้งที่ Office → Mario ขอ seduce Emma",
        dialogue: [
          "✗ \"Are you insane? I won't do it!\" — lock Emma sharing + Sofia",
          "✓ ตัวเลือกอื่นๆ ที่ตกลง seduce"
        ],
        note: "⚠️ ห้ามปฏิเสธ seduce Emma"
      },
      {
        id: "mario-sofia-branch",
        type: "branch",
        title: "Help Sofia vs Betray Sofia",
        warning: "ตัดสินใจที่ Gas Station — Help = Mario down + Trophy HEROIC · Betray = Side with Mario",
        prereq: "mario-katarina-meet",
        options: [
          {
            id: "help-sofia",
            label: "Help Sofia (Take Down Mario)",
            icon: "⚖️",
            color: "#3da9ff",
            tag: "romance",
            desc: "Gas Station: 'I'm ready to get you in' → Mario's home → Take down → cutscene → Sofia's home 3 ครั้ง → Shack (Living Weapon/Athlete) → Sofia's home",
            gain: [
              "Trophy HEROIC",
              "Sofia ending + Beach scenes",
              "Shack scene"
            ],
            lose: [
              "Emma sharing scenes (Emma โกรธ)",
              "Sofia Farm invitation"
            ],
            lock: ["Mario's villa access ต่อ"]
          },
          {
            id: "betray-sofia",
            label: "Betray Sofia (Side with Mario)",
            icon: "🐍",
            color: "#b026ff",
            tag: "share",
            desc: "Mario's Office: 'There's something I need to tell you' → กุญแจ Guest Room",
            gain: [
              "Guest Room access สำหรับ Sofia content",
              "Sofia Farm invitation (เฉพาะ route นี้)",
              "Emma double handjob (ถ้าจ่ายหนี้ก่อน Emma)",
              "Katarina special scene"
            ],
            lose: ["Trophy HEROIC", "Sofia's home ending"],
            lock: ["Take down Mario"]
          }
        ]
      }
    ]
  },

  katarina: {
    id: "katarina",
    name: "Katarina",
    portrait: "portraits/katarina.png",
    category: "peak",
    tags: ["share", "ntr"],
    intro: "ภรรยา Mario — break ที่ Terrace จน 'meow' · Farm invitation หลังจบ",
    steps: [
      {
        id: "katarina-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Office",
        prereq: "mario-2",
        action: "Sex กับ Katarina 2 ครั้งที่ Office → ไปหาที่ Terrace",
        note: ""
      },
      {
        id: "katarina-break",
        type: "step",
        day: "ทุกวัน",
        location: "Terrace",
        prereq: "katarina-1",
        action: "Sex ที่ Terrace ~3 ครั้งจนตกหลุมรัก · ได้ Kat PC wallpaper",
        dialogue: [
          "✓ \"Mario doesn't matter\" — signal break success",
          "✓ \"meow for you\" — confirm full break"
        ],
        note: "Trigger phrases ที่บอกว่าสำเร็จ"
      },
      {
        id: "katarina-farm",
        type: "step",
        day: "ทุกวัน",
        location: "Terrace / Library → Farm",
        prereq: "katarina-break",
        action: "เชิญ Farm จาก Terrace/Library · รีดนมหลายครั้ง → ซื้อ Cow outfit (Clay) · 3some กับ Emma ถ้าทั้งคู่ที่ Farm + Cow outfits",
        note: ""
      }
    ]
  },

  emma: {
    id: "emma",
    name: "Emma",
    portrait: "portraits/emma.png",
    category: "peak",
    tags: ["share", "ntr"],
    intro: "เจอที่ Sauna — Cryptids quest (BigFoot/Lizardman/Vampire) · Share with Mario vs Solo",
    steps: [
      {
        id: "emma-1",
        type: "step",
        day: "ทุกวัน",
        location: "Sauna",
        prereq: "mario-katarina-meet",
        action: "เจอ Emma ที่ Sauna 3 ครั้ง (สัปดาห์ละครั้ง)",
        note: ""
      },
      {
        id: "emma-branch",
        type: "branch",
        title: "Share Emma vs Solo Emma",
        warning: "ตัดสินใจครั้งที่ 3 ที่ Sauna",
        prereq: "emma-1",
        options: [
          {
            id: "share-mario",
            label: "Share with Mario",
            icon: "🤝",
            color: "#b026ff",
            tag: "share",
            desc: "Sauna 2 ครั้งต่อ → Mario's Office บอก → Sauna Mario join · ⚠️ ตัวเลือกอื่น lock Betraying Sofia + sharing",
            gain: [
              "Mario + Emma 3some (ทำซ้ำได้)",
              "Office sharing scenes",
              "Double handjob option (ถ้าจ่ายหนี้ก่อน)"
            ],
            lose: ["Solo Emma Farm scenes", "Cryptids quest (ต้อง solo)"],
            lock: ["Emma Farm invitation"]
          },
          {
            id: "solo",
            label: "Solo Emma (Take Down Mario)",
            icon: "🦄",
            color: "#3da9ff",
            tag: "romance",
            desc: "เก็บ Emma คนเดียว · ใช้ช่วย take down Mario",
            gain: [
              "Emma Farm invitation",
              "Cryptids Quest (BigFoot/Lizardman/Vampire)",
              "3some กับ Katarina (Farm + Cow outfits)"
            ],
            lose: ["Mario sharing scenes"],
            lock: ["Betraying route extras"]
          }
        ]
      },
      {
        id: "emma-cryptids",
        type: "step",
        day: "อังคาร",
        location: "Downtown → Evergreen / Harbor / Gas Station",
        prereq: "emma-branch",
        action: "Solo route + Farm invite → Emma ที่ Downtown วันอังคาร · Cryptid 1: Evergreen > Trail > Forest (BigFoot) · 2: Harbor > Sewers (Lizardman) · 3: Gas Station (Vampire — ต้องจบ Astrid quest)",
        note: "ใช้ Vampire Spit / Werewolf Hair / Divine Tear ทำ pills ที่ Evelyn"
      }
    ]
  },

  sofia: {
    id: "sofia",
    name: "Sofia",
    portrait: "portraits/sofia.png",
    category: "peak",
    tags: ["new", "romance", "share"],
    intro: "ตัวละครใหม่ 1.8E — เลือก Help (take down Mario) vs Betray · Trophy HEROIC",
    steps: [
      {
        id: "sofia-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "katarina-1",
        action: "หลัง sex Katarina 2 ครั้ง → เจอ Sofia ที่ Mall",
        note: ""
      },
      {
        id: "sofia-2",
        type: "step",
        day: "ศุกร์",
        location: "Gas Station",
        prereq: "sofia-1",
        action: "เจอ Sofia ที่ Gas Station วันศุกร์",
        dialogue: [
          "✓ \"Alright, Sofia. I'm in. Let's take him down\" — commit to taking down Mario"
        ],
        note: ""
      },
      {
        id: "sofia-method-branch",
        type: "branch",
        title: "วิธีเข้า Mario's house",
        warning: "ส่งผลต่อ Emma share + Sofia scenes",
        prereq: "sofia-2",
        options: [
          {
            id: "sneak",
            label: "Sneak Sofia in",
            icon: "🕵️",
            color: "#ff3d8c",
            tag: "share",
            desc: "✓ \"I could sneak you in\" (Mario sharing route) — Sofia เปลี่ยนเสื้อในรถ (ฉากใหม่)",
            gain: ["Sofia clothes change scene"],
            lose: [],
            lock: []
          },
          {
            id: "emma",
            label: "ใช้ Emma",
            icon: "👯",
            color: "#3da9ff",
            tag: "share",
            desc: "ใช้ Emma (ถ้าไม่ share กับ Mario)",
            gain: ["Emma assist scene"],
            lose: [],
            lock: []
          },
          {
            id: "cable",
            label: "Cable mic",
            icon: "🎤",
            color: "#888",
            tag: "romance",
            desc: "ใส่ cable mic",
            gain: ["Standard path"],
            lose: ["Special scenes"],
            lock: []
          }
        ]
      },
      {
        id: "sofia-final-1",
        type: "step",
        day: "ศุกร์",
        location: "Gas Station",
        prereq: "sofia-method-branch",
        action: "กลับ Gas Station วันศุกร์ → commit",
        dialogue: [
          "✓ \"I'm ready to get you in\" — confirm plan"
        ],
        note: ""
      },
      {
        id: "sofia-final-2",
        type: "step",
        day: "ศุกร์",
        location: "Mario's home",
        prereq: "sofia-final-1",
        action: "ไป Mario's home → initiate ฉาก Sofia (ถ้าเลือก initial share)",
        note: ""
      },
      {
        id: "sofia-takedown",
        type: "step",
        day: "ศุกร์",
        location: "Gas Station",
        prereq: "sofia-final-2",
        action: "กลับ Gas Station เลือก take down Mario",
        note: "⚠️ Take down Mario → Emma จะโกรธ + lock Emma sharing scenes"
      },
      {
        id: "sofia-cutscene",
        type: "step",
        day: "ศุกร์",
        location: "Mario's home",
        prereq: "sofia-takedown",
        action: "กลับ Mario's home สำหรับ cutscene",
        note: ""
      },
      {
        id: "sofia-reward",
        type: "step",
        day: "ศุกร์",
        location: "Gas Station",
        prereq: "sofia-cutscene",
        action: "ไป Gas Station รับ reward + Trophy HEROIC",
        note: "Trophy HEROIC"
      },
      {
        id: "sofia-final-3",
        type: "step",
        day: "ทุกวัน",
        location: "Sofia's home (Beach)",
        prereq: "sofia-reward",
        action: "ไป Sofia's home ที่ Beach 3 ครั้งในวันต่างๆ",
        note: ""
      },
      {
        id: "sofia-final-4",
        type: "step",
        day: "ทุกวัน",
        location: "Shack (ป่า)",
        prereq: "sofia-final-3",
        action: "ไป Shack ในป่า — ต้อง trait Living Weapon หรือ Athlete",
        note: "trait:Living Weapon หรือ trait:Athlete"
      },
      {
        id: "sofia-final-5",
        type: "step",
        day: "ทุกวัน",
        location: "Sofia's home",
        prereq: "sofia-final-4",
        action: "กลับ Sofia's home — จบ Sofia route",
        note: ""
      }
    ]
  },

  cerise: {
    id: "cerise",
    name: "Cerise (Android)",
    portrait: "portraits/cerise.png",
    category: "secret",
    tags: ["secret"],
    intro: "Secret NPC ในห้องลับใต้ library ของ Mario · Trophy FUTURE",
    steps: [
      {
        id: "cerise-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Library",
        prereq: "mario-1",
        action: "ไป Library ใน Mario's villa · ดู background — คลิก 'ปุ่มเล็กๆ บน bookshelf'",
        note: ""
      },
      {
        id: "cerise-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mario's Library (Secret room)",
        prereq: "cerise-1",
        action: "ออกจาก Library แล้วเข้าใหม่ → location ใหม่ปรากฏ · คุย Cerise",
        dialogue: [
          "✓ \"Do you have any special features\" — ปลดล็อกฉาก + Trophy FUTURE"
        ],
        note: "Trophy FUTURE"
      }
    ]
  },

  // ============================================================
  // HOSPITAL / SUPERNATURAL
  // ============================================================
  "dr-frost": {
    id: "dr-frost",
    name: "Dr. Frost",
    portrait: "portraits/dr-frost.png",
    category: "peak",
    tags: ["romance"],
    intro: "Doctor ที่ Hospital — ขาย health upgrades สำหรับ Spirit Fighting + Lactation Inducer",
    steps: [
      {
        id: "frost-1",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital",
        prereq: null,
        action: "ปลดล็อก Hospital: 1) แพ้ Spirit Fighting minigame หรือ 2) 30 วันโดยไม่ค้นพบ → car crash event",
        note: ""
      },
      {
        id: "frost-2",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital",
        prereq: "frost-1",
        action: "แพ้ Spirit Fighting → ตรวจกับ Nurse Nina · ซื้อ health upgrades",
        dialogue: [
          "✓ \"What kind of experiments are there\" — unlock experiment menu",
          "✓ \"test strength\" — Footjob scene"
        ],
        note: ""
      },
      {
        id: "frost-lactation",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital",
        prereq: "frost-2",
        action: "ขอ Lactation Inducer (สำหรับ Kirby Farm)",
        dialogue: [
          "✓ \"I need something… that makes women produce milk\" — Lactation Inducer"
        ],
        note: ""
      }
    ]
  },

  "nurse-nina": {
    id: "nurse-nina",
    name: "Nurse Nina",
    portrait: "portraits/nurse-nina.png",
    category: "peak",
    tags: ["secret", "romance"],
    intro: "พยาบาลที่ตรวจ MC ตอนแพ้ Spirit Fighting — ฉากเกี่ยวข้อง Dr. Frost",
    steps: [
      {
        id: "nina-1",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital",
        prereq: "frost-1",
        action: "แพ้ Spirit Fighting → ตรวจกับ Nurse Nina",
        note: ""
      },
      {
        id: "nina-2",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital",
        prereq: "nina-1",
        action: "ฉากเกี่ยวข้อง Dr. Frost / Hospital experiments",
        note: ""
      }
    ]
  },

  evelyn: {
    id: "evelyn",
    name: "Evelyn",
    portrait: "portraits/dr-frost.png",
    category: "peak",
    tags: ["pregnancy", "secret"],
    intro: "นักวิทยาศาสตร์ใน lab ที่ Foundry — แลก materials เป็น pills สำหรับ Anna · ตั้งครรภ์ end-of-quest 1.8E",
    steps: [
      {
        id: "evelyn-1",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital → Foundry > Harbor > Warehouse > Lab",
        prereq: "anna-raw-studio",
        action: "Anna raw ที่ studio เสร็จ → Hospital เจอ Evelyn ที่ hall · ไป Foundry > Harbor > Warehouse > Lab",
        note: ""
      },
      {
        id: "evelyn-pills",
        type: "step",
        day: "ทุกวัน",
        location: "Evelyn's Lab",
        prereq: "evelyn-1",
        action: "แลก materials เป็น pills: Futa (Vampire Spit จาก Astrid) / Booba (Werewolf Hair จาก Frosty vacation) / Cum (Divine Tear จาก Celeste worship)",
        note: ""
      },
      {
        id: "evelyn-mura",
        type: "step",
        day: "ทุกวัน",
        location: "Lab (cell)",
        prereq: "evelyn-pills",
        action: "เคลื่อนที่ไป cell — เจอ Dr. Mura · เลือกเข้าข้างหรือทิ้งไว้ (⚠️ ตัวเลือกนี้ไม่สำคัญใน 1.8E)",
        note: ""
      },
      {
        id: "evelyn-tentacle",
        type: "step",
        day: "ทุกวัน",
        location: "Evelyn's Lab",
        prereq: "evelyn-mura",
        action: "เยี่ยม lab — เห็นเธอกับ tentacle creature · เลือก 'share' → มี chance เห็นอีก",
        note: ""
      },
      {
        id: "evelyn-sex",
        type: "step",
        day: "ทุกวัน",
        location: "Evelyn's Lab",
        prereq: "evelyn-tentacle",
        action: "Evelyn รอ MC → ขอ sex",
        dialogue: [
          "✓ \"cum inside\" — progress (pregnancy path)",
          "✗ \"cum outside\" — Evelyn โกรธ รอครั้งหน้า"
        ],
        note: "⚠️ Cum outside → รอ"
      },
      {
        id: "evelyn-pregnancy",
        type: "step",
        day: "ทุกวัน",
        location: "Evelyn's Lab",
        prereq: "evelyn-sex",
        action: "ครั้งถัดไป — Evelyn ตั้งครรภ์ · ฉาก pregnant sex หรือพักผ่อน · Pregnancy 2 weeks",
        note: "⚠️ END OF QUEST 1.8E"
      },
      {
        id: "evelyn-extra",
        type: "step",
        day: "ทุกวัน",
        location: "Evelyn's Lab",
        prereq: "evelyn-sex",
        action: "หลัง sex → 'if there are any experiments she needs help with' → Nipple Serum (Nipple Fuck) หรือ Contraction Serum (Vaginal — 2 variants)",
        note: "⚠️ ไม่ trigger ตอนท้อง"
      }
    ]
  },

  "master-zhen": {
    id: "master-zhen",
    name: "Master Zhen",
    portrait: "portraits/master-zhen.png",
    category: "mentor",
    tags: ["quest-gateway", "trait-unlock", "share"],
    intro: "Sensei ที่ Temple — Spirit Fighting minigame · ให้ Living Weapon trait + Anna Chinese dress sharing",
    steps: [
      {
        id: "zhen-1",
        type: "step",
        day: "ทุกวัน",
        location: "Forest → Temple",
        prereq: null,
        action: "ไป Forest เริ่มเควส · หา Master Zhen ที่ Temple",
        note: ""
      },
      {
        id: "zhen-2",
        type: "step",
        day: "ทุกวัน",
        location: "Temple (Shrine portal)",
        prereq: "zhen-1",
        action: "ทำ Spirit Fighting minigame 3 ครั้งในวันต่างกัน · คลิก portal · ⚠️ ถ้าแพ้ตอน shrine แดง — ลองใหม่",
        note: "แพ้ปลดล็อก Hospital"
      },
      {
        id: "zhen-anna-share-1",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "zhen-2",
        action: "ต้อง seal Nyx (Living Weapon หรือ Sealed) ก่อน · คุย Zhen ที่ Temple",
        dialogue: [
          "✓ \"How's your garden?\" — trigger Anna garden dialogue chain"
        ],
        note: "⚠️ ต้อง raw Anna ที่ studio ก่อน + seal Nyx (ไม่ใช่ free)"
      },
      {
        id: "zhen-anna-share-2",
        type: "step",
        day: "ทุกวัน",
        location: "ครัว",
        prereq: "zhen-anna-share-1",
        action: "เจอ Anna ที่ครัว — เธอบอกเรื่อง garden",
        note: ""
      },
      {
        id: "zhen-anna-share-3",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "zhen-anna-share-2",
        action: "กลับ Temple เข้า/ออก 2 ครั้ง · Zhen ให้ Chinese dress",
        note: ""
      },
      {
        id: "zhen-anna-share-4",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "zhen-anna-share-3",
        action: "เลือก dialogue → share scene (ทำซ้ำได้)",
        dialogue: [
          "✓ \"You should thank him\" — trigger share scene"
        ],
        note: "Share scene repeatable"
      }
    ]
  },

  nyxara: {
    id: "nyxara",
    name: "Nyxara",
    portrait: "portraits/zhen-nyxara.png",
    category: "peak",
    tags: ["new", "trait-unlock", "secret"],
    intro: "Demon ที่ Shrine — 4 ตัวเลือกสำคัญ (Free/Sealed/Living Weapon/Face-sitting) · กระทบ Zhen aftermath และ Living Weapon trait",
    steps: [
      {
        id: "nyx-1",
        type: "step",
        day: "ทุกวัน",
        location: "Shrine",
        prereq: "zhen-2",
        action: "ไป Shrine เจอ Nyxara · เลือก: เปิดเผย cock (BJ scene) หรือไม่",
        note: ""
      },
      {
        id: "nyx-2",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "nyx-1",
        action: "Spirit Fighting อีก 2 ครั้ง · Nyx ปรากฏพูดเรื่องโลก",
        note: ""
      },
      {
        id: "nyx-3",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "nyx-2",
        action: "Spirit Fighting 1 ครั้งสุดท้าย · Nyx dialogue chain ก่อน final decision",
        dialogue: [
          "○ \"Why do you want to come here so badly?\"",
          "○ \"How do I know this isn't some kind of trick?\"",
          "○ \"Wait… You are the spirit who killed Master Zhen's son\""
        ],
        note: ""
      },
      {
        id: "nyx-final-branch",
        type: "branch",
        title: "Nyxara Final Decision (4 ตัวเลือก)",
        warning: "ตัวเลือกล็อก Zhen aftermath และ Living Weapon trait",
        prereq: "nyx-3",
        options: [
          {
            id: "free",
            label: "Free (let her out)",
            icon: "🦋",
            color: "#ff3d8c",
            tag: "romance",
            desc: "✓ \"Alright… come to this side. Be free.\"",
            gain: ["Nyx free", "Nyx at adult shop (Miss Zero)"],
            lose: ["Living Weapon trait"],
            lock: ["Anna sharing with Zhen"]
          },
          {
            id: "money",
            label: "Money (50k)",
            icon: "💰",
            color: "#ffd700",
            tag: "romance",
            desc: "✓ \"No. I won't let you out.\" → ✓ \"Money! SO MUCH MONEY!\"",
            gain: ["💰 $50,000", "Nyx free + adult shop"],
            lose: ["Living Weapon trait"],
            lock: ["Anna sharing with Zhen"]
          },
          {
            id: "facesit",
            label: "Face-sitting",
            icon: "🍑",
            color: "#b026ff",
            tag: "secret",
            desc: "✓ \"No. I won't let you out.\" → ✓ \"Sit on my face, demon!\"",
            gain: ["Face-sitting scene", "Nyx free + adult shop"],
            lose: ["Living Weapon trait"],
            lock: ["Anna sharing with Zhen"]
          },
          {
            id: "living-weapon",
            label: "Bind Powers (Living Weapon)",
            icon: "⚔️",
            color: "#3da9ff",
            tag: "trait-unlock",
            desc: "✓ \"No. I won't let you out.\" → ✓ \"Don't use your powers for evil anymore.\"",
            gain: [
              "Living Weapon trait",
              "Anna sharing with Zhen (Chinese dress)",
              "Nyx ที่ adult shop"
            ],
            lose: ["Money option"],
            lock: []
          },
          {
            id: "sealed",
            label: "Seal Nyx",
            icon: "🔒",
            color: "#888",
            tag: "trait-unlock",
            desc: "✓ \"No. I won't let you out.\" → ✓ \"Nothing. I want you to return to your realm, demon!\"",
            gain: [
              "Living Weapon trait",
              "Anna sharing with Zhen"
            ],
            lose: [
              "Nyx adult shop scenes",
              "Miss Zero Nyx interactions"
            ],
            lock: ["Nyx at Miss Zero's shop"]
          }
        ]
      }
    ]
  },

  // ============================================================
  // PEAK CITY / OTHER
  // ============================================================
  zuri: {
    id: "zuri",
    name: "Zuri",
    portrait: "portraits/zuri.png",
    category: "peak",
    tags: ["share", "steal-target"],
    intro: "เจ้าของร้านเสื้อผ้า — Joey ขอ prank · Steal vs Share branch",
    steps: [
      {
        id: "zuri-1",
        type: "step",
        day: "ทุกวัน",
        location: "Joey's spot",
        prereq: null,
        action: "Joey ขอ MC ช่วย prank Zuri · เห็นด้วยกับ prank",
        note: ""
      },
      {
        id: "zuri-2",
        type: "step",
        day: "ทุกวัน",
        location: "Restroom",
        prereq: "zuri-1",
        action: "บอก Zuri ว่ามีอะไรเกิดขึ้นใน Restroom",
        note: ""
      },
      {
        id: "zuri-route-branch",
        type: "branch",
        title: "Zuri Route — Steal vs Share with Joey",
        warning: "Steal/ไม่ทำ → Joey ขอรูป Zuri's ass สำหรับ Toni quest",
        prereq: "zuri-2",
        options: [
          {
            id: "steal",
            label: "Steal Zuri",
            icon: "🏴",
            color: "#b026ff",
            tag: "share",
            desc: "เก็บ Zuri ไว้ MC",
            gain: [
              "Zuri solo @ downtown hotel วันพุธ",
              "ทำซ้ำได้"
            ],
            lose: ["Joey FMM scenes"],
            lock: []
          },
          {
            id: "share-joey",
            label: "Share with Joey",
            icon: "🤝",
            color: "#3da9ff",
            tag: "share",
            desc: "Joey ได้ Zuri ด้วย",
            gain: [
              "Hotel scene + Joey FMM chance วันพุธ",
              "Joey สนับสนุน relationship"
            ],
            lose: ["Solo Zuri exclusive"],
            lock: []
          }
        ]
      },
      {
        id: "zuri-bar",
        type: "step",
        day: "พุธ",
        location: "Bar",
        prereq: "zuri-route-branch",
        action: "หลังจบเควส → Zuri ปรากฏที่ Bar วันพุธ · Steal route: เชิญไป downtown hotel · Share route: เหมือนกัน แต่มี chance Joey มาด้วย (FMM)",
        note: ""
      },
      {
        id: "zuri-shop",
        type: "step",
        day: "ทุกวัน",
        location: "Zuri's Shop",
        prereq: "zuri-route-branch",
        action: "ซื้อ: Red Outfit + Cool Outfit (Anna outdoor photos) + Special swim suit (Tropical Star 2)",
        note: ""
      }
    ]
  },

  haniya: {
    id: "haniya",
    name: "Haniya",
    portrait: "portraits/haniya.png",
    category: "peak",
    tags: ["locked-couple", "share"],
    intro: "แฟน Gabriel — locked couple · ไม่มี steal หรือ solo · 'ปล่อยให้มีความสุข'",
    steps: [
      {
        id: "haniya-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mall's Boutique / Park",
        prereq: "gabriel-4",
        action: "หลังจบ Gabriel + ทำ 'test' กับพวกเขา (share route) → เจอคู่ที่ Mall's Boutique หรือ Park (2 ฉากต่างกัน)",
        note: "⚠️ ไม่มี steal route หรือ solo — locked couple"
      }
    ]
  },

  river: {
    id: "river",
    name: "River",
    portrait: "portraits/river.png",
    category: "peak",
    tags: ["share", "secret"],
    intro: "Femboy/trap ที่ Tasha รู้จัก — ทำชุด cosplay · มี Phoenix sharing + gloryhole scenes",
    steps: [
      {
        id: "river-1",
        type: "step",
        day: "ทุกวัน",
        location: "Tasha's Comic Store → Park",
        prereq: null,
        action: "คุย Tasha เรื่อง cosplays → เธอแนะนำ · ไป Park วันศุกร์คุย River 3 ครั้ง",
        note: ""
      },
      {
        id: "river-2",
        type: "step",
        day: "ทุกวัน",
        location: "Studio",
        prereq: "river-1",
        action: "สั่งทำ costume 💰 $2k — Superhero / Witch / Chainmail (ใช้ที่ studio)",
        note: "💰 $2,000/ชุด"
      },
      {
        id: "river-story",
        type: "step",
        day: "ศุกร์",
        location: "บ้าน MC",
        prereq: "river-2",
        action: "เชิญ River มาบ้านวันศุกร์สำหรับ story time",
        note: ""
      },
      {
        id: "river-route-branch",
        type: "branch",
        title: "River Route — Story only vs Kiss (Routes)",
        warning: "ตัดสินใจหลัง story time",
        prereq: "river-story",
        options: [
          {
            id: "story",
            label: "'And the story ends.'",
            icon: "📖",
            color: "#888",
            tag: "romance",
            desc: "เล่นซ้ำได้ทุกศุกร์ — ไม่มี route",
            gain: ["Repeat story time"],
            lose: ["River routes ทั้งหมด"],
            lock: ["Phoenix sharing"]
          },
          {
            id: "kiss",
            label: "(Kiss him)",
            icon: "💋",
            color: "#b026ff",
            tag: "share",
            desc: "เริ่ม River routes · มี 35% chance Josef มา",
            gain: [
              "River sex scenes",
              "Phoenix sharing route available",
              "Gloryhole + secret interrupt scene",
              "Park's bathroom Phoenix RNG"
            ],
            lose: [],
            lock: []
          }
        ]
      },
      {
        id: "river-phoenix-1",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store",
        prereq: "river-route-branch",
        action: "Phoenix Share — ชนะ Tasha's Pen & Paper 3 ครั้ง",
        note: "Prereq สำหรับ Phoenix sharing"
      },
      {
        id: "river-phoenix-2",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store",
        prereq: "river-phoenix-1",
        action: "ซื้อ Lost Key ที่ Tasha's Comic Store",
        note: ""
      },
      {
        id: "river-phoenix-3",
        type: "step",
        day: "จันทร์/ศุกร์",
        location: "Park",
        prereq: "river-phoenix-2",
        action: "Park วันจันทร์/ศุกร์ — Phoenix + River + MC · เลือก share River กับ Phoenix",
        dialogue: [
          "✓ share River กับ Phoenix"
        ],
        note: ""
      },
      {
        id: "river-phoenix-4",
        type: "step",
        day: "ทุกวัน",
        location: "Park's bathroom",
        prereq: "river-phoenix-3",
        action: "Park's bathroom — Phoenix RNG events · Gloryhole interrupt scene",
        note: "⚠️ RNG events"
      }
    ]
  },

  himari: {
    id: "himari",
    name: "Himari",
    portrait: "portraits/himari.png",
    category: "peak",
    tags: ["romance"],
    intro: "Car dealer — 3-day fake boyfriend quest · ต้อง Heavenly Husband trait · Trophy COLLECTION = ซื้อรถทุกคัน",
    steps: [
      {
        id: "himari-prequest",
        type: "step",
        day: "ทุกวัน",
        location: "Dealership",
        prereq: "tristan-reward",
        action: "เยี่ยม Himari ที่ Dealership หลังมี Heavenly Husband trait → ฉาก",
        note: "trait:Heavenly Husband · ต้องไม่จน"
      },
      {
        id: "himari-trigger",
        type: "step",
        day: "ทุกวัน",
        location: "Entrance → Garage (elevator) → Apartment",
        prereq: "himari-prequest",
        action: "Entrance — Himari รออยู่ ตกลงเล่นเป็น 'boyfriend' · Garage → elevator → อพาร์ทเมนต์ Himari",
        note: ""
      },
      {
        id: "himari-day1",
        type: "step",
        day: "Day 1",
        location: "Himari's parents",
        prereq: "himari-trigger",
        action: "2 ตัวเลือกแรก (อะไรก็ได้) · ตัวเลือกหลังต้องเลือกถูกเพื่อให้พ่อแม่ชอบ",
        dialogue: [
          "✓ \"That's true, sir. But I have deep respect for Japanese culture.\"",
          "✓ \"No, but I hope that won't be a problem.\""
        ],
        note: ""
      },
      {
        id: "himari-day2",
        type: "step",
        day: "Day 2",
        location: "Himari's parents",
        prereq: "himari-day1",
        action: "2 ตัวเลือกแรกเกี่ยวกับการมีลูก · บทอื่นไม่สำคัญ — แค่อย่าบอกว่าไม่ชอบเธอ",
        note: ""
      },
      {
        id: "himari-day3",
        type: "step",
        day: "Day 3",
        location: "Himari's parents",
        prereq: "himari-day2",
        action: "เลือก dialogue เพื่อจบเควส",
        dialogue: [
          "✓ \"She's a cold beauty, like radiant winter-distant, yet impossible to ignore.\" — complete quest",
          "✗ ตัวเลือกอื่น = Himari บอก fail อีก"
        ],
        note: "⚠️ ตัวเลือกเดียวที่ถูก"
      },
      {
        id: "himari-bathroom",
        type: "step",
        day: "ทุกวัน",
        location: "Himari's bathroom",
        prereq: "himari-day3",
        action: "เยี่ยม Himari → bathroom 'brought condoms' → vag scene (condom break) · Repeatable",
        note: ""
      },
      {
        id: "himari-shrine",
        type: "step",
        day: "ทุกวัน",
        location: "Temple",
        prereq: "himari-day3",
        action: "Shrine Assistant: Temple ที่ Evergreen เห็นคุยกับ Zhen · Spirit hunt minigame 3-5 ครั้งเลือก Himari",
        note: ""
      }
    ]
  },

  "miss-zero": {
    id: "miss-zero",
    name: "Miss Zero",
    portrait: "portraits/miss-zero.png",
    category: "peak",
    tags: ["secret"],
    intro: "เจ้าของ adult shop ที่ Neon Road — ต้อง Pervert trait · เจ้านาย Nyxara",
    steps: [
      {
        id: "zero-1",
        type: "step",
        day: "จันทร์",
        location: "Gas Station (Charity Car Wash)",
        prereq: "anna-2",
        action: "Charity Car Wash 3 ครั้ง (Astrid) → ได้ Pervert trait",
        note: "trait:Pervert"
      },
      {
        id: "zero-2",
        type: "step",
        day: "ทุกวัน",
        location: "Adult shop @ Neon Road",
        prereq: "zero-1",
        action: "ไป Store Downtown",
        dialogue: [
          "✓ \"Pull out your penis\" — trigger scene"
        ],
        note: ""
      },
      {
        id: "zero-birthday",
        type: "step",
        day: "Anna's Birthday",
        location: "Adult shop",
        prereq: "zero-2",
        action: "Anna's Birthday — Zero ขอความช่วยเหลือ (take buttplug out) สำหรับ scented candles",
        note: ""
      }
    ]
  },

  tasha: {
    id: "tasha",
    name: "Tasha",
    portrait: "portraits/tasha.png",
    category: "peak",
    tags: ["quest-gateway", "romance"],
    intro: "เจ้าของ Comic Store — ขาย towers/Lost Key/costumes · มี private investigator + Pen & Paper minigame",
    steps: [
      {
        id: "tasha-1",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store (The Line)",
        prereq: null,
        action: "คุย Tasha ที่ร้าน",
        note: ""
      },
      {
        id: "tasha-shrine",
        type: "step",
        day: "สุ่ม",
        location: "Shrine → Comic Store",
        prereq: "tasha-1",
        action: "Shrine — Tasha ปรากฏใน random days · ถ่ายภาพให้ที่ร้าน · เจอแฟนของเธอที่ร้าน",
        note: ""
      },
      {
        id: "tasha-pi",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store",
        prereq: "tasha-shrine",
        action: "เจอ Tasha ที่ร้าน — ตกลงเป็น private investigator ของเธอ",
        note: ""
      },
      {
        id: "tasha-jasper",
        type: "step",
        day: "ทุกวัน",
        location: "Nightclub",
        prereq: "tasha-pi",
        action: "ไป Nightclub หา Jasper",
        note: ""
      },
      {
        id: "tasha-photo",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store",
        prereq: "tasha-jasper",
        action: "กลับมาที่ร้าน — แสดงรูปให้ Tasha · ถามว่าเธอเป็นยังไงในวันถัดไป",
        note: ""
      },
      {
        id: "tasha-dnd",
        type: "step",
        day: "ทุกวัน",
        location: "Mall → Comic Store",
        prereq: "tasha-1",
        action: "Pen & Paper minigame: ไป Mall เธอแจกใบปลิว · ตกลงเล่นที่ร้าน · ทีมแนะนำ: Blue MC + Alice + Himari + Kate · Boost D8 + Kate's Second Wind",
        note: "Alice ต้อง steal route (หรือ share + steal ทีหลัง)"
      },
      {
        id: "tasha-shop",
        type: "step",
        day: "ทุกวัน",
        location: "Comic Store",
        prereq: "tasha-1",
        action: "ซื้อ: Better towers (Amelia tower defense) · Lost Key (Phoenix/River share + Anna park bathroom) · DnD units",
        note: ""
      }
    ]
  },

  toni: {
    id: "toni",
    name: "Toni (Antonia)",
    portrait: "portraits/toni.png",
    category: "peak",
    tags: ["quest-gateway", "romance"],
    intro: "Badlands racer — เควสปลดล็อก internet at studio (prereq Celeste) · 💰 $60k รวม",
    steps: [
      {
        id: "toni-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mall → Badlands",
        prereq: "celeste-1",
        action: "Anna ถูกแทนที่บนปกนิตยสาร → ต้องการ stream → internet signal ไม่พอ · ไป Joey ที่ Mall → ไปคุย Toni ที่ parking lot Badlands · ตัวเลือก 1st meeting ไม่สำคัญ",
        note: "Toni อธิบายว่า Jack เป็นเจ้าของเธอ"
      },
      {
        id: "toni-race1",
        type: "step",
        day: "ทุกวัน",
        location: "Badlands parking lot",
        prereq: "toni-1",
        action: "Toni บอก Jack เป็นเจ้าของ · ไปเจอ Jack → 'squirt race' · 💰 Race 1: $20k",
        note: "💰 $20,000 · non-refundable"
      },
      {
        id: "toni-race2",
        type: "step",
        day: "ทุกวัน",
        location: "Badlands → Alley",
        prereq: "toni-race1",
        action: "เจอ Jack → Race 2 ($20k) · alley กับ Toni — Spank her (pic) · ขอ dinner → ที่อยู่ · เธอตกลงดื่มวันพฤหัสบดี",
        note: "💰 $20,000 · ดื่มวันพฤหัสบดี"
      },
      {
        id: "toni-house",
        type: "step",
        day: "ทุกวัน (ยกเว้นพุธ)",
        location: "Toni's house",
        prereq: "toni-race2",
        action: "ไปบ้าน Toni — เลือก 1 ใน 3 ตัวเลือก (ทั้งหมดยังเปิดอยู่ทีหลัง)",
        dialogue: [
          "○ \"Can you turn around for a second?\" — Ass pic",
          "○ \"What are we doing here?\" — เริ่ม route (recommended)",
          "○ \"You should work for me.\" — Garage mechanic (สำหรับ shower scene)"
        ],
        note: "หลังจาก: ไปบ้าน Toni → \"Wanna have some fun?\" = ฉากทำซ้ำได้"
      },
      {
        id: "toni-race3",
        type: "step",
        day: "ทุกวัน",
        location: "Badlands → alley",
        prereq: "toni-house",
        action: "ชนะ 3 races ต่อ · ปลดล็อก fuck ที่ parking lot alley (BJ/fuck) · ครั้งต่อไปที่ studio Toni ซ่อม internet · 💰 Race 3+: $20k",
        note: "💰 $20,000 · internet ✓"
      },
      {
        id: "toni-shower",
        type: "step",
        day: "พุธ",
        location: "Garage",
        prereq: "toni-race3",
        action: "หลังเชิญเป็น mechanic → Garage วันพุธ shower",
        note: ""
      }
    ]
  },

  celeste: {
    id: "celeste",
    name: "Celeste",
    portrait: "portraits/celeste.png",
    category: "peak",
    tags: ["rival", "romance"],
    intro: "Rival streamer ของ Anna · worship cock → Divine Tear (Evelyn Cum Pill) · ต้อง 30k subs + Trophy SAVIOR",
    steps: [
      {
        id: "celeste-1",
        type: "step",
        day: "ทุกวัน",
        location: "Mall",
        prereq: "anna-route-branch",
        action: "Celeste ปรากฏที่ Mall ตอน subs เริ่มเพิ่ม · แนะนำตัว",
        note: ""
      },
      {
        id: "celeste-2",
        type: "step",
        day: "ทุกวัน",
        location: "Mall → Theme Park (Badlands)",
        prereq: "celeste-1",
        action: "เจออีกครั้งที่ Mall → ขอไป theme park ที่ Badlands",
        dialogue: [
          "✓ \"Fine. Let's see where this goes.\" — accept theme park",
          "✓ \"Why does that bothers you\" — chain",
          "✓ \"Can we work together\" — final"
        ],
        note: ""
      },
      {
        id: "celeste-3",
        type: "step",
        day: "ทุกวัน",
        location: "ครัว → Studio",
        prereq: "celeste-2",
        action: "Anna บอกที่ครัวเรื่องปกนิตยสาร · เช็คนิตยสาร → Celeste main · Anna โกรธ → livestream · studio signal ไม่พอ → ทำเควส Toni",
        note: ""
      },
      {
        id: "celeste-4",
        type: "step",
        day: "ทุกวัน",
        location: "Starcon",
        prereq: "toni-race3",
        action: "30k subs + livestream ปลดล็อก + cure Anna's depression · Celeste ปรากฏตอนไปเจอแฟนๆ ที่ Starcon",
        note: "subs:30000 · ต้องจบ Anna depression (Trophy SAVIOR)"
      },
      {
        id: "celeste-work",
        type: "step",
        day: "ทุกวัน",
        location: "Theme Park",
        prereq: "celeste-4",
        action: "กลับ theme park คุย Celeste — ขอ 'work together'",
        note: ""
      },
      {
        id: "celeste-starcon-room",
        type: "step",
        day: "ทุกวัน",
        location: "Starcon",
        prereq: "celeste-work",
        action: "ไป Starcon → Celeste ปรากฏในห้อง (2 คำตอบ ok)",
        note: ""
      },
      {
        id: "celeste-5",
        type: "step",
        day: "ทุกวัน",
        location: "Theme Park",
        prereq: "celeste-starcon-room",
        action: "Theme park sequence — 3 วัน 3 ฉาก (BJ → Beg)",
        dialogue: [
          "✓ \"I feel something has changed between us\" — Day 1",
          "✓ \"Show her your cock\" — Day 1 → BJ scene",
          "✓ \"In the mood for something fun\" — Day 2",
          "○ \"Show me how much you desire it\" — Day 2 option",
          "○ \"I'm not sure you deserve my cock\" — Day 2 option",
          "○ \"Beg\" — Day 2 option (any of 3 progress)",
          "✓ Day 3 — เธอ beg"
        ],
        note: ""
      },
      {
        id: "celeste-final-branch",
        type: "branch",
        title: "Final Decision",
        warning: "อาจมีผลในอนาคต",
        prereq: "celeste-5",
        options: [
          {
            id: "play-fair",
            label: "Play fair",
            icon: "⚖️",
            color: "#3da9ff",
            tag: "romance",
            desc: "✓ \"Stop stealing Anna's followers. Play fair\"",
            gain: ["ฉากทำซ้ำที่ theme park", "Divine Tear (worship)"],
            lose: ["3some ที่ Starcon"],
            lock: []
          },
          {
            id: "video",
            label: "Record video",
            icon: "🎥",
            color: "#b026ff",
            tag: "share",
            desc: "✓ \"I want to record a little video for your followers\"",
            gain: [
              "ฉากทำซ้ำที่ theme park",
              "3some ที่ Starcon",
              "Divine Tear (worship)"
            ],
            lose: [],
            lock: []
          }
        ]
      }
    ]
  },

  // ============================================================
  // FARM
  // ============================================================
  kirby: {
    id: "kirby",
    name: "Kirby",
    portrait: "portraits/kirby.png",
    category: "peak",
    tags: ["share", "secret"],
    intro: "Farmer — เริ่ม Farm Saga · Robert (minotaur) share option · Ms. Kimura decision",
    steps: [
      {
        id: "kirby-1",
        type: "step",
        day: "ทุกวัน",
        location: "Downtown Streets",
        prereq: "frost-lactation",
        action: "Anna 3 hearts + Hospital + 32 วันผ่านไป → เจอ Kirby ที่ Downtown Streets",
        note: ""
      },
      {
        id: "kirby-2",
        type: "step",
        day: "ทุกวัน",
        location: "Plainview's Farm",
        prereq: "kirby-1",
        action: "ไป Farm บนแผนที่ · Kirby อธิบายสถานการณ์",
        note: ""
      },
      {
        id: "kirby-3",
        type: "step",
        day: "ทุกวัน",
        location: "Hospital → Farm → Barn",
        prereq: "kirby-2",
        action: "Dr. Frost: 'I need something… that makes women produce milk' → Lactation Inducer · กลับ Farm แสดงให้ Kirby · Barn รีดนม Kirby · เข้าบ้านเจอ Kirby + Clay — support the decision",
        note: ""
      },
      {
        id: "kirby-tank-1",
        type: "step",
        day: "ทุกวัน",
        location: "Apple Tree (Farm)",
        prereq: "kirby-3",
        action: "1st Tank — Apple Tree BJ scene",
        note: ""
      },
      {
        id: "kirby-tank-2",
        type: "step",
        day: "ทุกวัน",
        location: "Farm House",
        prereq: "kirby-tank-1",
        action: "2nd Tank — บ้าน farm",
        dialogue: [
          "✗ \"Kirby… Clay's right…\" — ห้ามเลือก"
        ],
        note: ""
      },
      {
        id: "kirby-tank-3",
        type: "step",
        day: "ทุกวัน",
        location: "Apple Tree (Farm)",
        prereq: "kirby-tank-2",
        action: "3rd Tank — Apple Tree Sex scene",
        note: ""
      },
      {
        id: "kirby-tank-4",
        type: "step",
        day: "ทุกวัน",
        location: "Farm",
        prereq: "kirby-tank-3",
        action: "4th Tank — Katarina + Emma cowprint scene (ต้องมี cow outfits)",
        note: ""
      },
      {
        id: "kirby-tank-5",
        type: "step",
        day: "ทุกวัน",
        location: "Farm",
        prereq: "kirby-tank-4",
        action: "5th Tank — Ms. Kimura รออยู่ (เริ่ม decision)",
        note: ""
      },
      {
        id: "kirby-kimura-branch",
        type: "branch",
        title: "Ms. Kimura Decision",
        warning: "Best choice: 'I need time to think'",
        prereq: "kirby-tank-5",
        options: [
          {
            id: "take-offer",
            label: "Take the offer",
            icon: "💰",
            color: "#ffd700",
            tag: "secret",
            desc: "✗ \"I'll take the offer\" — ได้เงิน + BJ แต่เสีย farm",
            gain: ["เงินจาก Kimura", "Ms. Kimura BJ scene (hotel)"],
            lose: ["Farm + Kirby", "Robert share"],
            lock: ["Kirby route ต่อ"]
          },
          {
            id: "refuse",
            label: "Refuse",
            icon: "🛡️",
            color: "#3da9ff",
            tag: "romance",
            desc: "○ \"I'm not interested\" — รักษา farm",
            gain: ["Farm preserved", "Robert share available"],
            lose: ["Ms. Kimura scene"],
            lock: []
          },
          {
            id: "fifty-fifty",
            label: "Need time → 50/50 ✅ BEST",
            icon: "🤝",
            color: "#ff3d8c",
            tag: "secret",
            desc: "✓ \"I need time to think before I decide\" → counteroffer Fifty-fifty → ROOM 69 BJ + Farm",
            gain: [
              "Ms. Kimura BJ scene",
              "Farm preserved + Kirby happy",
              "Robert share unlocked"
            ],
            lose: [],
            lock: []
          }
        ]
      },
      {
        id: "kirby-robert-1",
        type: "step",
        day: "ทุกวัน",
        location: "Apple Tree",
        prereq: "kirby-kimura-branch",
        action: "50/50 route — Apple Tree ถาม Kirby เรื่อง Robert (minotaur)",
        note: ""
      },
      {
        id: "kirby-robert-2",
        type: "step",
        day: "ทุกวัน",
        location: "SHED",
        prereq: "kirby-robert-1",
        action: "ไป SHED เจอ minotaur — dialogue chain",
        dialogue: [
          "✓ \"How did you meet Kirby?\" — ถ้า sex Kirby แล้ว → share option ปรากฏ",
          "✓ \"Ever thought about… getting frisky with Kirby?\" — trigger share path"
        ],
        note: ""
      },
      {
        id: "kirby-robert-3",
        type: "step",
        day: "ทุกวัน",
        location: "Apple Tree",
        prereq: "kirby-robert-2",
        action: "กลับ Apple Tree บอก Kirby",
        note: ""
      },
      {
        id: "kirby-robert-4",
        type: "step",
        day: "ทุกวัน",
        location: "SHED",
        prereq: "kirby-robert-3",
        action: "กลับ SHED → ฉาก share",
        dialogue: [
          "✗ \"I'm not really into that, Kirby\" — ห้ามเลือก"
        ],
        note: "⚠️ Final scene — careful choice"
      }
    ]
  },

  astrid: {
    id: "astrid",
    name: "Astrid",
    portrait: "portraits/astrid.png",
    category: "peak",
    tags: ["new", "quest-gateway", "trait-unlock"],
    intro: "Charity carwash — Pervert trait gateway · เควสใหม่ 1.8E: หา item จาก Noire (vampire)",
    steps: [
      {
        id: "astrid-carwash",
        type: "step",
        day: "จันทร์",
        location: "Gas Station",
        prereq: "anna-2",
        action: "Anna 2 hearts + เจอ Astrid → Gas Station วันจันทร์ · ผู้หญิงสุ่ม: Astrid / Anna (slut route 3rd CG) / Katarina / Amelia · 3 ครั้ง → Pervert trait",
        note: "trait:Pervert"
      },
      {
        id: "astrid-harbor",
        type: "step",
        day: "ทุกวัน",
        location: "Harbor → Gas Station",
        prereq: "anna-4",
        action: "Anna 4 hearts ปลดล็อก Harbor · ไป Harbor — event Astrid + Noire · เยี่ยม Astrid ที่ Gas Station — Noire ขโมยของ",
        note: ""
      },
      {
        id: "astrid-noire",
        type: "step",
        day: "จันทร์",
        location: "Noire's Haunted House (Foundry)",
        prereq: "astrid-harbor",
        action: "ไป Noire's Haunted House วันจันทร์ · เล่นชนะ minigame 3 ครั้ง (ไฟส่อง Astrid เติม bar, กด space ซ่อนเมื่อเห็น Noire)",
        note: "ซื้อ upgrades จาก Joey ที่ Mall ทำให้ง่ายขึ้น (optional)"
      },
      {
        id: "astrid-final",
        type: "step",
        day: "จันทร์",
        location: "Haunted House",
        prereq: "astrid-noire",
        action: "สัปดาห์ถัดไป — ชนะ minigame อีก 1 ครั้ง → ฉาก Astrid (ทำซ้ำได้ทุกครั้งที่ชนะ)",
        note: ""
      },
      {
        id: "astrid-vampire",
        type: "step",
        day: "อังคาร",
        location: "Gas Station",
        prereq: "astrid-final",
        action: "Cryptid #3 ของ Emma (Vampire): Gas Station — vampire + ฉาก unrepeatable Astrid + Emma · Vampire Spit → Futa Pill ที่ Evelyn",
        note: "ต้องจบ Astrid quest ก่อนถึงจะบอก Emma ได้"
      }
    ]
  },

  vanessa: {
    id: "vanessa",
    name: "Vanessa",
    portrait: "portraits/vanessa.png",
    category: "peak",
    tags: ["secret", "romance"],
    intro: "Librarian — confessionary scene · ฉากสั้น",
    steps: [
      {
        id: "vanessa-1",
        type: "step",
        day: "ทุกวัน",
        location: "Library (Downtown > Streets)",
        prereq: null,
        action: "เยี่ยม Library · Study with her 3 ครั้ง",
        note: ""
      },
      {
        id: "vanessa-2",
        type: "step",
        day: "ทุกวัน",
        location: "Library",
        prereq: "vanessa-1",
        action: "ครั้งถัดไป — มี chance เห็นเธอ jacking off → ให้เธอทำต่อ",
        dialogue: [
          "✓ \"desire her\" — ครั้งแรกจะถูกปฏิเสธ"
        ],
        note: ""
      },
      {
        id: "vanessa-3",
        type: "step",
        day: "ศุกร์",
        location: "Church",
        prereq: "vanessa-2",
        action: "ไป Church วันศุกร์ — chance เจอเธอ",
        dialogue: [
          "✓ \"confess + sins\" — ฉากที่ confessionary"
        ],
        note: ""
      },
      {
        id: "vanessa-4",
        type: "step",
        day: "ทุกวัน",
        location: "Library",
        prereq: "vanessa-3",
        action: "หลังฉาก church — Library พูด 'desire her' อีก → ฉาก (2 variations) ไม่ปฏิเสธ",
        dialogue: [
          "✓ \"desire her\" — ครั้งที่ 2 ฉาก unlock"
        ],
        note: ""
      }
    ]
  },

  nadia: {
    id: "nadia",
    name: "Nadia",
    portrait: "portraits/nadia.png",
    category: "peak",
    tags: ["romance"],
    intro: "Milkshake shop — ฉากเดียว",
    steps: [
      {
        id: "nadia-1",
        type: "step",
        day: "ทุกวัน",
        location: "Milkshake shop",
        prereq: null,
        action: "ขอ milkshake 5 ครั้งติด → single scene",
        note: ""
      }
    ]
  },

  // ============================================================
  // VACATION GIRLS
  // ============================================================
  leilani: {
    id: "leilani",
    name: "Leilani",
    portrait: "portraits/leilani.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Tropical Vacation Star 3 (Part 1) · เจอที่ Bar",
    steps: [
      {
        id: "leilani-1",
        type: "step",
        day: "Weekend (Tropical)",
        location: "Tropical Bar",
        prereq: "anna-route-branch",
        action: "Tropical Star 3: ไป Bar — sex กับ Leilani ในห้อง",
        note: ""
      }
    ]
  },

  freya: {
    id: "freya",
    name: "Freya",
    portrait: "portraits/freya.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Tropical Vacation Star 3 (Final) · ปรากฏที่ Beach",
    steps: [
      {
        id: "freya-1",
        type: "step",
        day: "Weekend (Tropical)",
        location: "Tropical Beach",
        prereq: "leilani-1",
        action: "หลัง Leilani: ไป beauty contest · กลับ Beach — Freya ปรากฏ · ครั้งถัดไป Freya ชวน Anna เข้าห้อง",
        dialogue: [
          "✓ \"How about we relax in the sun?\" — Anna chain",
          "✓ \"Sure no problem\" — Anna chain",
          "✓ \"Why don't you show me?\" — Anna chain final"
        ],
        note: ""
      }
    ]
  },

  riku: {
    id: "riku",
    name: "Riku",
    portrait: "portraits/riku.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Japan Vacation Star 2 · เจอที่ Cafe",
    steps: [
      {
        id: "riku-1",
        type: "step",
        day: "Weekend (Japan)",
        location: "Japanese Cafe",
        prereq: null,
        action: "ไป cafe 2 ครั้ง · จ่ายเงิน · สัปดาห์ถัดไป Riku ชวนเข้าห้องหลัง → จ่ายอีกครั้ง → ฉาก",
        dialogue: [
          "✓ \"tits are on the menu\" — trigger paid scene"
        ],
        note: "ต้องเป็นเพื่อน Adrian ก่อน"
      }
    ]
  },

  chihiro: {
    id: "chihiro",
    name: "Chihiro",
    portrait: "portraits/chihiro.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Japan Vacation Star 1 · เจอที่ Shrine · เกี่ยวข้อง Daiju + Hiroji",
    steps: [
      {
        id: "chihiro-1",
        type: "step",
        day: "Weekend (Japan)",
        location: "Japanese Shrine",
        prereq: null,
        action: "ไป shrine เจอ Chihiro · กลับมา 1 สัปดาห์ — Daiju เตือน · ถาม Chihiro · สัปดาห์ถัดไป หา Hiroji (option ที่โรงแรม) จ่ายเงิน · เจอ Chihiro บอกว่ารู้ความจริง ขอเข้าร่วม",
        note: ""
      }
    ]
  },

  mei: {
    id: "mei",
    name: "Mei",
    portrait: "portraits/mei.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Japan Vacation Star 3 · ผู้หญิงแต่งงานแล้ว — รถไฟไป temple",
    steps: [
      {
        id: "mei-1",
        type: "step",
        day: "Weekend (Japan)",
        location: "Japanese train",
        prereq: null,
        action: "เจอ Mei กับสามี 2 ครั้งบนรถไฟไป temple · ครั้งที่ 2 ให้ที่อยู่ · โทรเรียกมาโรงแรม 2 ครั้ง",
        note: ""
      }
    ]
  },

  sakura: {
    id: "sakura",
    name: "Sakura",
    portrait: "portraits/sakura.png",
    category: "vacation",
    tags: ["vacation"],
    intro: "Japan Vacation Preliminary · Japanese massage",
    steps: [
      {
        id: "sakura-1",
        type: "step",
        day: "Weekend (Japan)",
        location: "Japanese massage",
        prereq: null,
        action: "ไป Japanese massage 2 ครั้ง → ฉาก",
        note: ""
      }
    ]
  }
};

// Expose globally + module export
if (typeof window !== "undefined") {
  window.WALKTHROUGH_DATA = WALKTHROUGH_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = WALKTHROUGH_DATA;
}
