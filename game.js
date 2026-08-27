/**
 * Suthep GO!! (สุเทพโก!!) - Game Logic & State Engine
 */

class SuthepGoGame {
    constructor() {
        this.numPlayers = 3; // 1 Human + 2 AI Bots
        this.cardsPerHand = 9;
        this.currentRound = 1;
        this.maxRounds = 3;

        this.deck = [];
        this.players = [
            { id: 0, name: "คุณ (นักธรรมชาติวิทยา)", isAi: false, hand: [], tableau: [], seedBank: [], roundScores: [0, 0, 0], totalScore: 0 },
            { id: 1, name: "น้องอ็อกเก้น (Geo Bot)", isAi: true, hand: [], tableau: [], seedBank: [], roundScores: [0, 0, 0], totalScore: 0 },
            { id: 2, name: "น้องดอย (Eco Bot)", isAi: true, hand: [], tableau: [], seedBank: [], roundScores: [0, 0, 0], totalScore: 0 }
        ];

        this.selectedCards = [null, null, null]; // Selections for current turn
        this.loupeActive = [false, false, false]; // If loupe double-pick is activated
        this.turnPhase = 'select'; // 'select' | 'reveal' | 'round_end' | 'game_end'
        this.pitchDemoActive = false;

        this.initDOM();
    }

    initDOM() {
        document.getElementById('btn-start-game')?.addEventListener('click', () => this.startNewGame());
        document.getElementById('btn-pitch-demo')?.addEventListener('click', () => this.startPitchDemo());
        document.getElementById('btn-confirm-selection')?.addEventListener('click', () => this.confirmHumanSelection());
        document.getElementById('btn-use-loupe')?.addEventListener('click', () => this.toggleLoupeMode());
        document.getElementById('btn-next-round')?.addEventListener('click', () => this.nextRound());
        document.getElementById('btn-restart-game')?.addEventListener('click', () => this.startNewGame());
    }

    startNewGame() {
        sounds.playCardSelect();
        this.pitchDemoActive = false;
        this.currentRound = 1;
        this.deck = generateDeck();

        const banner = document.getElementById('pitch-banner');
        if (banner) banner.classList.add('hidden');

        this.players.forEach(p => {
            p.tableau = [];
            p.seedBank = [];
            p.roundScores = [0, 0, 0];
            p.totalScore = 0;
        });

        this.startRound();
    }

    startRound() {
        this.turnPhase = 'select';
        this.loupeActive = [false, false, false];
        this.selectedCards = [null, null, null];

        // Clear tableaus for new round (except seedBank which persists across rounds)
        this.players.forEach(p => p.tableau = []);

        // Deal hands (9 cards per player)
        this.players.forEach(p => {
            p.hand = this.deck.splice(0, this.cardsPerHand);
        });

        this.renderAll();
        this.logMessage(`🌲 เริ่มต้นฤดูกาลที่ ${this.currentRound}! ได้รับการ์ดคนละ ${this.cardsPerHand} ใบ`);
    }

    // AI Decision logic
    chooseAiCards(playerIdx) {
        const p = this.players[playerIdx];
        if (!p.hand || p.hand.length === 0) return [];

        const hand = [...p.hand];

        // 1. Check if AI has Loupe played in tableau & hand >= 2
        let countToPick = 1;
        const hasLoupeInTableau = p.tableau.some(c => c.type === CARD_TYPES.LOUPE);
        if (hasLoupeInTableau && hand.length >= 2 && Math.random() > 0.3) {
            countToPick = 2;
            this.loupeActive[playerIdx] = true;
        }

        // Score each card in hand
        const evaluated = hand.map((card, idx) => {
            let weight = 1;
            if (card.type === CARD_TYPES.SPRING) weight += 4;
            if (card.type === CARD_TYPES.FLOWER_3) weight += 5;
            if (card.type === CARD_TYPES.SEED) weight += 3;

            const existingNewts = p.tableau.filter(c => c.type === CARD_TYPES.NEWT).length;
            if (card.type === CARD_TYPES.NEWT && existingNewts % 2 === 1) weight += 6;

            const existingCrabs = p.tableau.filter(c => c.type === CARD_TYPES.CRAB).length;
            if (card.type === CARD_TYPES.CRAB && (existingCrabs % 3 === 1 || existingCrabs % 3 === 2)) weight += 6;

            const existingTrees = p.tableau.filter(c => c.type === CARD_TYPES.TREE).length;
            if (card.type === CARD_TYPES.TREE && existingTrees > 0) weight += 4;

            return { card, idx, weight };
        });

        evaluated.sort((a, b) => b.weight - a.weight);

        const chosen = evaluated.slice(0, countToPick).map(e => e.card);
        return chosen;
    }

    toggleLoupeMode() {
        const human = this.players[0];
        const hasLoupe = human.tableau.some(c => c.type === CARD_TYPES.LOUPE);
        if (!hasLoupe) {
            alert("คุณต้องมี 'แว่นขยายส่องธรรมชาติ' อยู่ในพื้นที่การ์ดที่เล่นแล้วก่อน จึงจะกดใช้ได้!");
            return;
        }
        this.loupeActive[0] = !this.loupeActive[0];
        sounds.playCardSelect();
        this.renderHumanHand();
        this.updateLoupeButton();
    }

    updateLoupeButton() {
        const btn = document.getElementById('btn-use-loupe');
        if (!btn) return;
        const human = this.players[0];
        const hasLoupe = human.tableau.some(c => c.type === CARD_TYPES.LOUPE);

        if (!hasLoupe) {
            btn.style.display = 'none';
        } else {
            btn.style.display = 'inline-flex';
            if (this.loupeActive[0]) {
                btn.classList.add('active');
                btn.innerHTML = '🔍 กำลังใช้แว่นขยาย (เลือก 2 ใบ)';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '🔍 กดใช้แว่นขยาย (หยิบ 2 ใบ)';
            }
        }
    }

    selectHumanCard(cardId) {
        if (this.turnPhase !== 'select') return;

        const human = this.players[0];
        const maxPick = (this.loupeActive[0] && human.hand.length >= 2) ? 2 : 1;

        let currentSelection = this.selectedCards[0] || [];
        if (!Array.isArray(currentSelection)) {
            currentSelection = currentSelection ? [currentSelection] : [];
        }

        const cardObj = human.hand.find(c => c.id === cardId);
        if (!cardObj) return;

        const alreadyIdx = currentSelection.findIndex(c => c.id === cardId);
        if (alreadyIdx >= 0) {
            currentSelection.splice(alreadyIdx, 1);
        } else {
            if (currentSelection.length < maxPick) {
                currentSelection.push(cardObj);
                sounds.playCardSelect();
            } else {
                currentSelection = [cardObj];
                sounds.playCardSelect();
            }
        }

        this.selectedCards[0] = currentSelection;
        this.renderHumanHand();

        const confirmBtn = document.getElementById('btn-confirm-selection');
        if (confirmBtn) {
            confirmBtn.disabled = (currentSelection.length === 0);
        }
    }

    confirmHumanSelection() {
        const humanSelection = this.selectedCards[0];
        if (!humanSelection || (Array.isArray(humanSelection) && humanSelection.length === 0)) return;

        // AI Selections
        this.selectedCards[1] = this.chooseAiCards(1);
        this.selectedCards[2] = this.chooseAiCards(2);

        this.processTurn();
    }

    processTurn() {
        this.turnPhase = 'reveal';
        sounds.playCardPass();

        // 1. Move selected cards from hands to tableaus & log actions
        this.players.forEach((p, idx) => {
            let picks = this.selectedCards[idx];
            if (!picks) picks = [];
            if (!Array.isArray(picks)) picks = [picks];

            const cardNames = [];

            picks.forEach(card => {
                if (!card) return;
                cardNames.push(card.name);

                // Remove from hand
                const handIdx = p.hand.findIndex(c => c.id === card.id);
                if (handIdx >= 0) p.hand.splice(handIdx, 1);

                // Check if Seed card -> goes to seedBank
                if (card.type === CARD_TYPES.SEED) {
                    p.seedBank.push(card);
                } else {
                    p.tableau.push(card);
                }
            });

            if (cardNames.length > 0) {
                const icon = idx === 0 ? '🌿' : (idx === 1 ? '🤖' : '🦊');
                this.logMessage(`${icon} <strong>${p.name}</strong> เล่นการ์ด: <span class="text-amber-600 font-bold">${cardNames.join(', ')}</span>`);
            }

            // Handle Loupe Swap Back
            if (this.loupeActive[idx]) {
                const loupeIdx = p.tableau.findIndex(c => c.type === CARD_TYPES.LOUPE);
                if (loupeIdx >= 0) {
                    const loupeCard = p.tableau.splice(loupeIdx, 1)[0];
                    p.hand.push(loupeCard); // Put Loupe card into hand to pass
                    this.logMessage(`🔍 ${p.name} ใช้แว่นขยาย! หยิบการ์ดเพิ่ม 2 ใบ และส่งคืนแว่นขยายลงกอง`);
                }
                this.loupeActive[idx] = false;
            }
        });

        // 2. Pass remaining hands left (Round 1 & 3 clockwise, Round 2 counter-clockwise)
        if (this.players[0].hand.length > 0) {
            const passClockwise = (this.currentRound !== 2);
            if (passClockwise) {
                const tempHand0 = this.players[0].hand;
                this.players[0].hand = this.players[2].hand;
                this.players[2].hand = this.players[1].hand;
                this.players[1].hand = tempHand0;
            } else {
                const tempHand0 = this.players[0].hand;
                this.players[0].hand = this.players[1].hand;
                this.players[1].hand = this.players[2].hand;
                this.players[2].hand = tempHand0;
            }
            this.selectedCards = [null, null, null];
            this.turnPhase = 'select';

            const confirmBtn = document.getElementById('btn-confirm-selection');
            if (confirmBtn) confirmBtn.disabled = true;

            this.renderAll();
        } else {
            // End of round!
            this.endRound();
        }
    }

    // Calculate score for a player in a round
    calculateRoundScore(player) {
        let score = 0;
        const details = [];

        // 1. Water Spring + Flowers multiplier
        let springMultiplierActive = false;
        player.tableau.forEach(card => {
            if (card.type === CARD_TYPES.SPRING) {
                springMultiplierActive = true;
            } else if ([CARD_TYPES.FLOWER_1, CARD_TYPES.FLOWER_2, CARD_TYPES.FLOWER_3].includes(card.type)) {
                let pts = card.basePoints;
                if (springMultiplierActive) {
                    pts *= 3;
                    springMultiplierActive = false;
                    details.push(`🌸 ${card.name} (คูณตาน้ำ x3) = +${pts} แต้ม`);
                } else {
                    details.push(`🌸 ${card.name} = +${pts} แต้ม`);
                }
                score += pts;
            }
        });

        // 2. Crocodile Newt (Pair = 5 pts)
        const newts = player.tableau.filter(c => c.type === CARD_TYPES.NEWT).length;
        const newtPairs = Math.floor(newts / 2);
        if (newtPairs > 0) {
            const pts = newtPairs * 5;
            score += pts;
            details.push(`🦎 กะท่างน้ำ ${newts} ตัว (${newtPairs} คู่) = +${pts} แต้ม`);
        } else if (newts > 0) {
            details.push(`🦎 กะท่างน้ำ ${newts} ตัว (ขาดคู่) = 0 แต้ม`);
        }

        // 3. Waterfall Crab (Trio = 10 pts)
        const crabs = player.tableau.filter(c => c.type === CARD_TYPES.CRAB).length;
        const crabTrios = Math.floor(crabs / 3);
        if (crabTrios > 0) {
            const pts = crabTrios * 10;
            score += pts;
            details.push(`🦀 ปูเรด ${crabs} ตัว (${crabTrios} เซ็ต) = +${pts} แต้ม`);
        } else if (crabs > 0) {
            details.push(`🦀 ปูเรด ${crabs} ตัว (ไม่ครบ 3) = 0 แต้ม`);
        }

        // 4. Giant Forest Tree (1, 3, 6, 10, 15 pts)
        const trees = player.tableau.filter(c => c.type === CARD_TYPES.TREE).length;
        const treeScores = [0, 1, 3, 6, 10, 15];
        const treePts = trees >= 5 ? 15 : treeScores[trees];
        if (trees > 0) {
            score += treePts;
            details.push(`🌳 ต้นไม้ยางนา ${trees} ต้น = +${treePts} แต้ม`);
        }

        return { score, details };
    }

    endRound() {
        this.turnPhase = 'round_end';
        sounds.playComboChime();

        // 1. Calculate Base Round Scores
        const roundResults = this.players.map(p => this.calculateRoundScore(p));

        // 2. Calculate Forest Biome (Maki Roll) scores
        const biomeCounts = this.players.map(p => {
            return p.tableau.reduce((sum, card) => {
                return card.type === CARD_TYPES.BIOME ? sum + (card.biomeIcons || 1) : sum;
            }, 0);
        });

        // Determine Biome Ranks (1st = 6 pts, 2nd = 3 pts)
        const sortedBiomes = [...biomeCounts].sort((a, b) => b - a);
        const firstScore = sortedBiomes[0];
        const secondScore = sortedBiomes.find(s => s < firstScore) || 0;

        this.players.forEach((p, idx) => {
            let biomePts = 0;
            if (biomeCounts[idx] > 0) {
                if (biomeCounts[idx] === firstScore) {
                    biomePts = 6;
                    roundResults[idx].details.push(`🏔️ ความหลากหลายระดับป่าสูงสุด (อันดับ 1) = +6 แต้ม`);
                } else if (biomeCounts[idx] === secondScore && secondScore > 0) {
                    biomePts = 3;
                    roundResults[idx].details.push(`🏔️ ความหลากหลายระดับป่า (อันดับ 2) = +3 แต้ม`);
                }
            }
            const finalRoundScore = roundResults[idx].score + biomePts;
            p.roundScores[this.currentRound - 1] = finalRoundScore;
            p.totalScore += finalRoundScore;
        });

        this.renderAll();
        this.showRoundSummaryModal(roundResults);
    }

    showRoundSummaryModal(roundResults) {
        const modal = document.getElementById('modal-round-summary');
        const content = document.getElementById('round-summary-content');
        if (!modal || !content) return;

        let html = `<h3 class="text-xl font-extrabold text-emerald-800 mb-4 text-center">สรุปคะแนน ฤดูกาลที่ ${this.currentRound}</h3>`;
        html += `<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">`;

        this.players.forEach((p, idx) => {
            const res = roundResults[idx];
            html += `
                <div class="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4">
                    <h4 class="font-extrabold text-emerald-900 mb-2">${p.name}</h4>
                    <div class="text-3xl font-black text-emerald-600 mb-3">${p.roundScores[this.currentRound - 1]} <span class="text-sm font-normal text-slate-500">แต้ม</span></div>
                    <ul class="text-xs text-slate-600 space-y-1">
                        ${res.details.length > 0 ? res.details.map(d => `<li>• ${d}</li>`).join('') : '<li>• ไม่มีแต้มในรอบนี้</li>'}
                    </ul>
                </div>
            `;
        });

        html += `</div>`;

        if (this.currentRound < this.maxRounds) {
            html += `<button id="btn-modal-next-round" class="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-2xl shadow transition">เข้าสู่ฤดูกาลที่ ${this.currentRound + 1} ➔</button>`;
        } else {
            html += `<button id="btn-modal-end-game" class="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-black rounded-2xl shadow transition">ดูสรุปคะแนนสุดท้าย & ผู้ชนะ! 🏆</button>`;
        }

        content.innerHTML = html;
        modal.classList.remove('hidden');

        document.getElementById('btn-modal-next-round')?.addEventListener('click', () => {
            modal.classList.add('hidden');
            this.nextRound();
        });

        document.getElementById('btn-modal-end-game')?.addEventListener('click', () => {
            modal.classList.add('hidden');
            this.endGame();
        });
    }

    nextRound() {
        if (this.currentRound < this.maxRounds) {
            this.currentRound++;
            this.startRound();
        } else {
            this.endGame();
        }
    }

    endGame() {
        this.turnPhase = 'game_end';
        sounds.playPitchFanfare();

        // Calculate Seed Bank Scores (+6 for max, -6 for min)
        const seedCounts = this.players.map(p => p.seedBank.length);
        const maxSeeds = Math.max(...seedCounts);
        const minSeeds = Math.min(...seedCounts);

        this.players.forEach((p, idx) => {
            let seedBonus = 0;
            if (maxSeeds > 0 && seedCounts[idx] === maxSeeds) {
                seedBonus = 6;
            }
            if (minSeeds < maxSeeds && seedCounts[idx] === minSeeds) {
                seedBonus = -6;
            }
            p.seedBonus = seedBonus;
            p.totalScore += seedBonus;
        });

        // Sort players by total score
        const leaderboard = [...this.players].sort((a, b) => b.totalScore - a.totalScore);

        this.showFinalScoreModal(leaderboard);
    }

    showFinalScoreModal(leaderboard) {
        const modal = document.getElementById('modal-final-summary');
        const content = document.getElementById('final-summary-content');
        if (!modal || !content) return;

        const winner = leaderboard[0];

        let html = `
            <div class="text-center mb-6">
                <div class="inline-block p-4 bg-amber-100 rounded-full text-5xl mb-2">🏆</div>
                <h2 class="text-2xl font-extrabold text-emerald-900">ผู้ชนะคือ: ${winner.name}!</h2>
                <p class="text-slate-600 text-sm mt-1">ผู้พิทักษ์ความหลากหลายทางชีวภาพดอยสุเทพสูงสุดด้วยคะแนน ${winner.totalScore} แต้ม</p>
            </div>

            <div class="space-y-3 mb-6">
        `;

        leaderboard.forEach((p, rank) => {
            html += `
                <div class="flex items-center justify-between p-4 ${rank === 0 ? 'bg-amber-50 border-2 border-amber-400' : 'bg-slate-50 border border-slate-200'} rounded-2xl">
                    <div class="flex items-center gap-3">
                        <span class="font-black text-lg ${rank === 0 ? 'text-amber-600' : 'text-slate-400'}">#${rank + 1}</span>
                        <div>
                            <div class="font-bold text-slate-800">${p.name}</div>
                            <div class="text-xs text-slate-500">
                                ฤดูกาล: ${p.roundScores.join(' + ')} | เมล็ดพันธุ์ (${p.seedBank.length} ใบ): ${p.seedBonus >= 0 ? '+' : ''}${p.seedBonus}
                            </div>
                        </div>
                    </div>
                    <div class="text-2xl font-black text-emerald-600">${p.totalScore} <span class="text-xs font-normal text-slate-500">แต้ม</span></div>
                </div>
            `;
        });

        html += `
            </div>
            <button id="btn-final-restart" class="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-2xl shadow transition">เล่นใหม่อีกครั้ง 🔄</button>
        `;

        content.innerHTML = html;
        modal.classList.remove('hidden');

        document.getElementById('btn-final-restart')?.addEventListener('click', () => {
            modal.classList.add('hidden');
            this.startNewGame();
        });
    }

    // Quick Pitching Demo Launcher
    startPitchDemo() {
        sounds.playPitchFanfare();
        this.pitchDemoActive = true;
        this.currentRound = 1;

        this.players.forEach(p => {
            p.tableau = [];
            p.seedBank = [];
            p.roundScores = [0, 0, 0];
            p.totalScore = 0;
        });

        // Setup custom preset hand for instant pitch showcase
        this.players[0].hand = [
            CARDS_MASTER.find(c => c.type === CARD_TYPES.SPRING),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.FLOWER_3), // สะแล่งหอมไก๋
            CARDS_MASTER.find(c => c.type === CARD_TYPES.NEWT),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.NEWT),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.TREE),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.SEED),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.LOUPE),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.BIOME),
            CARDS_MASTER.find(c => c.type === CARD_TYPES.CRAB)
        ].map((template, idx) => ({ id: `demo_card_${idx}`, ...template }));

        const deck = generateDeck();
        this.players[1].hand = deck.splice(0, 9);
        this.players[2].hand = deck.splice(0, 9);

        this.turnPhase = 'select';
        this.selectedCards = [null, null, null];
        this.renderAll();

        const banner = document.getElementById('pitch-banner');
        if (banner) {
            banner.classList.remove('hidden');
            banner.innerHTML = `
                📌 <strong>โหมดการนำเสนอ (Pitch Demo Active):</strong> 
                การ์ดในมือคุณถูกจัดเตรียมเพื่อสาธิตคอมโบ [ตาน้ำห้วยแก้ว + สะแล่งหอมไก๋ x3 = 9 แต้ม] และ [กะท่างน้ำคู่ = 5 แต้ม] ทันที!
            `;
        }

        this.logMessage("🌟 เริ่มต้นโหมด Pitch Demo! ลองเลือก 'ตาน้ำห้วยแก้ว' แล้วชมผลลัพธ์คอมโบ x3 ในรอบถัดไป");
    }

    logMessage(msg) {
        const logBox = document.getElementById('game-log');
        if (!logBox) return;
        const entry = document.createElement('div');
        entry.className = 'py-1 border-b border-emerald-100 text-slate-700 text-xs font-semibold';
        entry.innerHTML = `▸ ${msg}`;
        logBox.prepend(entry);
    }

    // Render Methods
    renderAll() {
        this.renderHeaderInfo();
        this.renderHumanHand();
        this.renderTableaus();
        this.updateLoupeButton();
    }

    renderHeaderInfo() {
        document.getElementById('lbl-round-num').innerText = this.currentRound;
        document.getElementById('lbl-turn-phase').innerText = this.turnPhase === 'select' ? 'เลือกการ์ด 1 ใบ' : 'เปิดเผยและส่งต่อ';
        document.getElementById('lbl-human-score').innerText = this.players[0].totalScore;
    }

    renderHumanHand() {
        const container = document.getElementById('human-hand-container');
        if (!container) return;

        const human = this.players[0];
        const selectedList = this.selectedCards[0] || [];
        const selectedIds = (Array.isArray(selectedList) ? selectedList : [selectedList]).map(c => c?.id);

        container.innerHTML = human.hand.map(card => {
            const isSelected = selectedIds.includes(card.id);
            return `
                <div class="card-item ${isSelected ? 'selected' : ''}" onclick="window.game.selectHumanCard('${card.id}')" style="background-color: ${card.bgColor}; border-color: ${card.borderColor}">
                    <div class="card-badge" style="background-color: ${card.badgeColor}">${card.category}</div>
                    <div class="card-art-container">
                        ${card.imageSrc ? `<img src="${card.imageSrc}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" class="card-img-art" />` : ''}
                        <div class="card-icon" style="display: ${card.imageSrc ? 'none' : 'block'}">${card.iconSvg}</div>
                    </div>
                    <div class="card-title">${card.name}</div>
                    <div class="card-subtext">${card.subtext}</div>
                    <div class="card-desc">${card.description}</div>
                </div>
            `;
        }).join('');
    }

    renderTableaus() {
        this.players.forEach((p, idx) => {
            const container = document.getElementById(`tableau-player-${idx}`);
            if (!container) return;

            const allPlayed = [...p.tableau, ...p.seedBank];

            container.innerHTML = allPlayed.map(card => `
                <div class="mini-card" style="background-color: ${card.bgColor}; border-color: ${card.borderColor}">
                    ${card.imageSrc ? `<img src="${card.imageSrc}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" class="mini-card-img" />` : ''}
                    <div class="mini-card-icon" style="display: ${card.imageSrc ? 'none' : 'block'}">${card.iconSvg}</div>
                    <div class="mini-card-name">${card.name}</div>
                </div>
            `).join('');

            const scoreElem = document.getElementById(`score-player-${idx}`);
            if (scoreElem) scoreElem.innerText = p.totalScore;
        });
    }
}

// Auto-initialize and start game on page load
window.addEventListener('DOMContentLoaded', () => {
    window.game = new SuthepGoGame();
    window.game.startNewGame();
});
