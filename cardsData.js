/**
 * Suthep GO!! (สุเทพโก!!) - Cards Data Registry (Pastel Kids Theme & Anime Artwork)
 * Total Deck: 108 Cards
 * Theme: Doi Suthep Nature Study Center (DSNC) & Endemic Biodiversity
 */

const CARD_TYPES = {
    SPRING: 'spring',        // ตาน้ำห้วยแก้ว (Wasabi effect - x3 for next flower)
    FLOWER_1: 'flower_1',    // เอื้องแซะ (1 pt)
    FLOWER_2: 'flower_2',    // ดอกคำมอกหลวง (2 pts)
    FLOWER_3: 'flower_3',    // สะแล่งหอมไก๋ (3 pts)
    NEWT: 'newt',            // กะท่างน้ำดอยสุเทพ (Pair = 5 pts)
    CRAB: 'crab',            // ปูน้ำตกดอยสุเทพ / ปูเรด (Trio = 10 pts)
    TREE: 'tree',            // ต้นไม้ยักษ์ฟื้นฟูป่า (1, 3, 6, 10, 15 pts)
    BIOME: 'biome',          // ระดับป่า 4 ชั้น (Maki Roll icon points)
    SEED: 'seed',            // เมล็ดพันธุ์ไม้ท้องถิ่น (Seed Bank - Pudding end-game score)
    LOUPE: 'loupe'           // แว่นขยายส่องลายหิน (Chopsticks - Swap for 2 cards)
};

const CARDS_MASTER = [
    // 1. ตาน้ำห้วยแก้ว (Spring / Wasabi) - 6 Cards
    {
        type: CARD_TYPES.SPRING,
        name: "ตาน้ำห้วยแก้ว",
        category: "💧 ตาน้ำบริสุทธิ์",
        subtext: "สายน้ำเย็นแห่งดอยสุเทพ",
        description: "วางรองรับไว้ก่อน หากได้พืชดอกใบถัดไป จะเติบโตงดงามได้แต้ม x3 ทันที!",
        imageSrc: "images/water_spring.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 6C32 6 12 30 12 42C12 53.05 20.95 62 32 62C43.05 62 52 53.05 52 42C52 30 32 6 32 6Z" fill="#38bdf8"/><path d="M26 36C26 36 20 44 24 50C28 56 36 54 36 54" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`,
        badgeColor: "#0ea5e9",
        bgColor: "#e0f2fe",
        borderColor: "#38bdf8",
        count: 6,
        multiplier: 3
    },

    // 2. พืชดอกเด่น (Flowers / Nigiri)
    {
        type: CARD_TYPES.FLOWER_1,
        name: "เอื้องแซะ",
        category: "🌸 กล้วยไม้หอม",
        subtext: "ดอกหอมพืชถิ่นเดียว",
        description: "ได้ 1 แต้ม (ถ้ามีตาน้ำรองรับ จะคูณ 3 เป็น 3 แต้ม)",
        imageSrc: "images/flower_orchid.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#fb7185"/><circle cx="32" cy="16" r="10" fill="#f43f5e"/><circle cx="32" cy="48" r="10" fill="#f43f5e"/><circle cx="16" cy="32" r="10" fill="#f43f5e"/><circle cx="48" cy="32" r="10" fill="#f43f5e"/><circle cx="32" cy="32" r="6" fill="#fef08a"/></svg>`,
        badgeColor: "#fb7185",
        bgColor: "#fff1f2",
        borderColor: "#f43f5e",
        basePoints: 1,
        count: 8
    },
    {
        type: CARD_TYPES.FLOWER_2,
        name: "ดอกคำมอกหลวง",
        category: "🌼 ดอกไม้สีทอง",
        subtext: "ดอกไม้ประจำ มช.",
        description: "ได้ 2 แต้ม (ถ้ามีตาน้ำรองรับ จะคูณ 3 เป็น 6 แต้ม)",
        imageSrc: "images/flower_kham_mok.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 10L37 25L52 27L40 37L44 52L32 43L20 52L24 37L12 27L27 25L32 10Z" fill="#fbbf24"/><circle cx="32" cy="32" r="9" fill="#f59e0b"/></svg>`,
        badgeColor: "#f59e0b",
        bgColor: "#fefce8",
        borderColor: "#fbbf24",
        basePoints: 2,
        count: 8
    },
    {
        type: CARD_TYPES.FLOWER_3,
        name: "สะแล่งหอมไก๋",
        category: "🌺 ดอกไม้หายาก",
        subtext: "พืชถิ่นเดียวดอยสุเทพ",
        description: "ได้ 3 แต้ม (ถ้ามีตาน้ำรองรับ จะคูณ 3 เป็น 9 แต้ม)",
        imageSrc: "images/flower_salang.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 8C20 8 14 24 32 56C50 24 44 8 32 8Z" fill="#ec4899"/><circle cx="32" cy="24" r="7" fill="#fef08a"/></svg>`,
        badgeColor: "#ec4899",
        bgColor: "#fdf2f8",
        borderColor: "#f472b6",
        basePoints: 3,
        count: 6
    },

    // 3. กะท่างน้ำดอยสุเทพ (Newt / Tempura) - 14 Cards
    {
        type: CARD_TYPES.NEWT,
        name: "กะท่างน้ำดอยสุเทพ",
        category: "🦎 สัตว์เฉพาะถิ่น",
        subtext: "นิวต์ส้มดอยสุเทพ",
        description: "สะสมเป็นคู่ 2 ใบ = 5 แต้ม (ถ้ามีเศษ 1 ใบ = 0 แต้ม)",
        imageSrc: "images/suthep_newt.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="32" rx="22" ry="12" fill="#fb923c"/><circle cx="18" cy="28" r="4" fill="#ea580c"/><circle cx="46" cy="28" r="4" fill="#ea580c"/><path d="M12 36C12 36 20 44 32 44C44 44 52 36 52 36" stroke="#c2410c" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="24" r="3" fill="#fef08a"/></svg>`,
        badgeColor: "#f97316",
        bgColor: "#fff7ed",
        borderColor: "#fb923c",
        count: 14
    },

    // 4. ปูน้ำตกดอยสุเทพ / ปูเรด (Crab / Sashimi) - 14 Cards
    {
        type: CARD_TYPES.CRAB,
        name: "ปูเรดดอยสุเทพ",
        category: "🦀 ปูสีแดงสดใส",
        subtext: "ดัชนีชี้วัดน้ำบริสุทธิ์",
        description: "สะสมครบเซ็ต 3 ใบ = 10 แต้ม (หากไม่ครบ 3 ใบ = 0 แต้ม)",
        imageSrc: "images/suthep_crab.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="34" rx="16" ry="12" fill="#f87171"/><path d="M16 34L6 24M48 34L58 24" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><circle cx="10" cy="22" r="5" fill="#dc2626"/><circle cx="54" cy="22" r="5" fill="#dc2626"/><circle cx="26" cy="30" r="2.5" fill="#ffffff"/><circle cx="38" cy="30" r="2.5" fill="#ffffff"/></svg>`,
        badgeColor: "#ef4444",
        bgColor: "#fef2f2",
        borderColor: "#f87171",
        count: 14
    },

    // 5. ต้นไม้ยักษ์ฟื้นฟูป่า (Tree / Dumpling) - 14 Cards
    {
        type: CARD_TYPES.TREE,
        name: "ต้นไม้ยักษ์ยางนา",
        category: "🌳 ต้นไม้ฟื้นฟูป่า",
        subtext: "ร่มเงาและฟื้นฟูธรรมชาติ",
        description: "ยิ่งสะสมเยอะแต้มยิ่งพุ่ง! (1ใบ=1pt, 2ใบ=3pt, 3ใบ=6pt, 4ใบ=10pt, 5ใบ+=15pt)",
        imageSrc: "images/giant_tree.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><rect x="27" y="38" width="10" height="20" fill="#a16207" rx="3"/><path d="M32 6L14 26H22L10 40H54L42 26H50L32 6Z" fill="#4ade80"/></svg>`,
        badgeColor: "#22c55e",
        bgColor: "#f0fdf4",
        borderColor: "#4ade80",
        count: 14
    },

    // 6. ระดับป่า 4 ชั้น (Biomes / Maki Roll) - 22 Cards (Mix of 1, 2, 3 icons)
    {
        type: CARD_TYPES.BIOME,
        name: "ป่าเต็งรัง & เบญจพรรณ",
        category: "🍃 ป่าเชิงดอย",
        subtext: "ความสูง 300-800m",
        description: "แข่งกันสะสมสัญลักษณ์ระดับป่ามากที่สุดในรอบ (อันดับ 1 = 6 แต้ม, อันดับ 2 = 3 แต้ม)",
        imageSrc: "images/dry_forest.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M12 50L32 14L52 50H12Z" fill="#a3e635"/><circle cx="32" cy="24" r="6" fill="#fde047"/></svg>`,
        badgeColor: "#84cc16",
        bgColor: "#f7fee7",
        borderColor: "#a3e635",
        biomeIcons: 1,
        count: 10
    },
    {
        type: CARD_TYPES.BIOME,
        name: "ป่าสนเขา & สันเขา",
        category: "🌲 ป่าสนเขา",
        subtext: "ความสูง 800-1,200m",
        description: "แข่งกันสะสมสัญลักษณ์ระดับป่ามากที่สุดในรอบ (อันดับ 1 = 6 แต้ม, อันดับ 2 = 3 แต้ม)",
        imageSrc: "images/pine_forest.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 52L32 12L48 52H16Z" fill="#22c55e"/><path d="M24 40L32 20L40 40H24Z" fill="#86efac"/></svg>`,
        badgeColor: "#16a34a",
        bgColor: "#f0fdf4",
        borderColor: "#4ade80",
        biomeIcons: 2,
        count: 8
    },
    {
        type: CARD_TYPES.BIOME,
        name: "ป่าดิบเขายอดดอย",
        category: "☁️ ป่าหมอกยอดดอย",
        subtext: "ความสูง 1,200-1,685m",
        description: "แข่งกันสะสมสัญลักษณ์ระดับป่ามากที่สุดในรอบ (อันดับ 1 = 6 แต้ม, อันดับ 2 = 3 แต้ม)",
        imageSrc: "images/cloud_forest.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><path d="M8 54L32 8L56 54H8Z" fill="#10b981"/><path d="M32 8L42 28H22L32 8Z" fill="#6ee7b7"/><path d="M10 44C20 40 44 40 54 44" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`,
        badgeColor: "#059669",
        bgColor: "#ecfdf5",
        borderColor: "#34d399",
        biomeIcons: 3,
        count: 4
    },

    // 7. เมล็ดพันธุ์ไม้ท้องถิ่น (Seed Bank / Pudding) - 12 Cards
    {
        type: CARD_TYPES.SEED,
        name: "เมล็ดพันธุ์มะค่าโมง",
        category: "🌰 ธนาคารเมล็ดพันธุ์",
        subtext: "สะสมยาวข้ามรอบจนจบเกม!",
        description: "แยกสะสมไว้ข้างตัวจนจบ 3 รอบ! คนที่สะสมมากสุดได้ +6 แต้ม (น้อยสุดโดนหัก -6 แต้ม)",
        imageSrc: "images/seed_bank.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="34" rx="14" ry="18" fill="#ca8a04"/><ellipse cx="32" cy="24" rx="8" ry="6" fill="#fde047"/><path d="M32 40C32 40 26 48 32 54" stroke="#fef9c3" stroke-width="3"/></svg>`,
        badgeColor: "#d97706",
        bgColor: "#fefce8",
        borderColor: "#facc15",
        count: 12
    },

    // 8. แว่นขยายส่องลายหิน (Geo-Loupe / Chopsticks) - 4 Cards
    {
        type: CARD_TYPES.LOUPE,
        name: "แว่นขยายส่องธรรมชาติ",
        category: "🔍 แว่นขยายวิเศษ",
        subtext: "อุปกรณ์คู่ใจน้องอ็อกเก้น",
        description: "วางลงในรอบนี้ เพื่อกดปุ่ม 'ใช้แว่นขยาย' เลือกหยิบการ์ดได้ 2 ใบพร้อมกันในรอบถัดไป!",
        imageSrc: "images/geo_loupe.jpg",
        iconSvg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="28" cy="28" r="16" stroke="#a855f7" stroke-width="6" fill="#f3e8ff"/><path d="M40 40L56 56" stroke="#9333ea" stroke-width="8" stroke-linecap="round"/><circle cx="24" cy="24" r="6" fill="#ffffff" opacity="0.8"/></svg>`,
        badgeColor: "#c084fc",
        bgColor: "#faf5ff",
        borderColor: "#c084fc",
        count: 4
    }
];

// Helper to generate full shuffled 108 card deck
function generateDeck() {
    const deck = [];
    let idCounter = 1;
    CARDS_MASTER.forEach(template => {
        for (let i = 0; i < template.count; i++) {
            deck.push({
                id: `card_${idCounter++}`,
                ...template
            });
        }
    });
    // Shuffle using Fisher-Yates
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}
