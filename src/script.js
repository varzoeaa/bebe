// ============================================================================
// CONFIGURATION - EDIT THESE VALUES FOR YOUR MISSION
// ============================================================================

const CONFIG = {
    // Answers - case insensitive for text, exact match for numbers
    answers: {
        crossword: 'THE BEBES',
        sudoku: '8934',
        cube: '21',
        final: 'POCHITA',
        anagram: 'SZERETLEK',
        imageRecognition: 'PRAISE THE BEBE',
    },

    // Text content for each phase
    texts: {
        intro: `Kapcsolat létrehozva.
A rendszer több részre bontott üzenetet észlelt.
A hozzáféréshez teljesítened kell az összes próbát.

Hajrá.`,

        phase1Intro: `Az első próbát a lakásban, offline találod meg,
    ott, ahova csak a Poopieval járunk.
    Írd be az eredményt.`,

        phase2Intro: `A második próba elmés kis gépészmérnököknek való.
        Az alatt találod ami rózsaszín is, világit is de nem magyar.`,

        phase2Reveal: `A 4 jegyű kódhoz annak a sor-oszlop metszetnek az ikonszámát írd be,
    amelyet a feladvány külön jelöl.
    Csak a kiválasztott négy pozíció száma kell, egymás után.
    [3:3], [4:9], [8:3], [7:6]`,

        phase3Intro: `A harmadik próba egy 3D-s kaland.
        Keresd meg a mintát a testeken, és rakd őket jól össze.
        Írd be amit találtál!`,

        phase4Intro: `A negyedik fázisban QR-kódokat kell találnod a lakásban.
    Mindegyik QR egy új találós kérdéshez vezet.
    Minden helyes válasz után kapsz egy betűt.
    Írd fel a betűket, mert a végén ezekből áll össze a megfejtés.`,

        phase4Idle: `Keress egy QR-kódot a lakásban, majd nyisd meg.
    Ha megtaláltad, itt automatikusan megjelenik a hozzá tartozó találós kérdés.`,

        phase4FinalPrompt: `Mind a 7 QR-küldetés kész.
    Írd be a feljegyzett betűkből összeálló végső megfejtést.`,

        phase5Intro: `Az ötödik próba ott hever ahol a legtöbb új
        jövőbeli kalandunk vár ránk, és ahol a legtöbb titok van.
        Rakd össze a fecniket és írd be a megfejtést!`,

        phase6Intro: `Ismerd fel, mit látsz rajta, majd írd be a választ.`,

        phase6MissingImage: `Nincs kép beállítva.
    Tedd be localStorage-ba a \\"phase6ImageSrc\\" kulcs alá a kép URL-jét vagy base64 adatát.`,

        successIntro: `Hozzáférés engedélyezve.
Az összes blokád feloldódott.
Az üzenet beolvasható.`,

        finalMessage: `A boríték helye: a párnád alatt.`,

        closingMessage: `Most már minden a helyére került.`,
    },

    qrRiddles: {
        1: {
            question: 'Nem vagyok főfogás, mégis rám éhezel a legjobban.',
            answer: ['orál', 'szopás'],
            letter: 'H',
            hint: 'térden állva, szájjal, nyelvvel.',
        },
        2: {
            question: 'Nem zuhany, mégis eláztatta Miattad a lepedőt.',
            answer: 'squirt',
            letter: 'T',
            hint: 'Angolul van, és nem spriccel, hanem…',
        },
        3: {
            question: 'Nem vagyok nyaklánc mégis a nyakatokon végzem.',
            answer: 'póráz',
            letter: 'P',
            hint: 'Nem vagy állat, mégis jól áll.',
        },
        4: {
            question: 'Láttam én már mindent, el is dugít gyakran az élet. Minden testnedved örömmel nyelem.',
            answer: 'zuhanyzó',
            letter: 'A',
            hint: 'Nem csak mosakodásra használod, hanem másra is.',
        },
        5: {
            question: 'Itt nézed az arcom, miközben mondod, hogy ne nézzek félre.',
            answer: 'tükör',
            letter: 'O',
            hint: 'Többször is szexeltünk már előtte.',
        },
        6: {
            question: 'Néha túl bő, néha túl szűk. Sokszor felesleges. Sajnos publikusan viseletes.',
            answer: 'nadrág',
            letter: 'C',
            hint: 'Nem alsónadrág.',
        },
        7: {
            question: 'Ez az egyetlen ajándék, ami nem fér dobozba. Nincs benne papír, masni, csak az, hogy mekkorát fog baszni.',
            answer: ['Ati', 'Én'],
            letter: 'I',
            hint: 'Az én bebém beceneve, ahogy én hívom.',
        },
    },

    // 3-level hints: hard -> medium -> explicit
    hints: {
        crossword: [
            'Két szóból áll.',
            'Angolul van.',
            'Az első szó egy névelő.',
        ],
        sudoku: [
            'Bal felső 3x3-as blokkot nézd.',
            'Az első sor sokat segít.',
            'Bal felső blokk a közpső sor jobboldali mezője.',
        ],
        cube: [
            'Színek számítanak is meg nem is.',
            'Nem kell egymásra pakolni őket.',
            'Szám van rajta',
        ],
        final: [
            'Nem számot keresel, hanem szót.',
            'Chainsaw Man',
        ],
        anagram: [
            'Ezek betűk.',
            'Van felesleges',
        ],
        imageRecognition: [
        ],
    },

    music: {
        enabled: true,
        volume: 0.12,
    },

    typingSound: {
        enabled: true,
        volume: 0.018,
        minIntervalMs: 26,
    },

    // Typing effect speed (ms per character)
    typingSpeed: 40,
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const STATE = {
    currentPhase: 0,  // 0 = intro, 1-6 = phases, 7 = final
    answers: {
        crossword: null,
        sudoku: null,
        cube: null,
        final: null,
        anagram: null,
        imageRecognition: null,
    },
    musicEnabled: CONFIG.music.enabled,
    hintLevels: {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
    },
    typingLastTickAt: 0,
    typingAudioUnlocked: false,
    soundExperienceEnabled: false,
    hasChosenStartGate: false,
    noButtonRunawayInterval: null,
    noButtonRunawayStarted: false,
    phase2RevealShown: false,
    qrSolved: {},
    qrDisplayOrder: [],
    systemNotice: '',
};

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    syncPhaseWithQrRequest();
    initializeApp();
    setupEventListeners();

    if (STATE.currentPhase === 0 && !STATE.systemNotice) {
        showStartGate();
    } else {
        hideStartGate();
        showPhase(STATE.currentPhase);
    }
});

function initializeApp() {
    STATE.soundExperienceEnabled = STATE.musicEnabled;
    initializeTypingSound();
    initializeBackgroundMusic();
    updateMusicButton();
}

function setupEventListeners() {
    document.getElementById('startYesBtn').addEventListener('click', () => handleStartGateChoice(true));
    setupRunawayNoButton();

    // Music toggle
    document.getElementById('musicToggle').addEventListener('click', toggleMusic);

    // Reset button
    document.getElementById('resetBtn').addEventListener('click', resetProgress);

    // Phase buttons
    document.getElementById('startBtn').addEventListener('click', () => nextPhase());
    document.getElementById('phase1Btn').addEventListener('click', () => validateAnswer(1));
    document.getElementById('phase2Btn').addEventListener('click', () => validateAnswer(2));
    document.getElementById('phase2ReadyBtn').addEventListener('click', revealPhase2Instruction);
    document.getElementById('phase3Btn').addEventListener('click', () => validateAnswer(3));
    document.getElementById('phase4RiddleBtn').addEventListener('click', validateQrRiddleAnswer);
    document.getElementById('phase4SkipBtn').addEventListener('click', skipQrForTesting);
    document.getElementById('phase4Btn').addEventListener('click', () => validateAnswer(4));
    document.getElementById('phase5Btn').addEventListener('click', () => validateAnswer(5));
    document.getElementById('phase6Btn').addEventListener('click', () => validateAnswer(6));
    document.getElementById('phase1HintBtn').addEventListener('click', () => showHint(1));
    document.getElementById('phase2HintBtn').addEventListener('click', () => showHint(2));
    document.getElementById('phase3HintBtn').addEventListener('click', () => showHint(3));
    document.getElementById('phase4HintBtn').addEventListener('click', () => showHint(4));
    document.getElementById('phase5HintBtn').addEventListener('click', () => showHint(5));
    document.getElementById('restartBtn').addEventListener('click', restartMission);

    // Enter key on inputs
    ['phase1Input', 'phase2Input', 'phase3Input', 'phase4Input', 'phase4RiddleInput', 'phase5Input', 'phase6Input'].forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    if (id === 'phase4RiddleInput') {
                        validateQrRiddleAnswer();
                        return;
                    }

                    const phaseNum = parseInt(id.replace(/\D/g, ''));
                    if (phaseNum) validateAnswer(phaseNum);
                }
            });
        }
    });
}

function syncPhaseWithQrRequest() {
    const requestedQrId = getRequestedQrId();
    if (!requestedQrId) {
        return;
    }

    if (STATE.currentPhase < 4) {
        STATE.systemNotice = 'Ez meg egy rejtett kuldetes. Frissitsd a rendszert, hogy tovabb tudj lepni.';

        const params = new URLSearchParams(window.location.search);
        params.delete('r');
        const nextQuery = params.toString();
        const cleanUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash || ''}`;
        window.history.replaceState({}, '', cleanUrl);
    }
}

function updateSystemNotice() {
    const noticeEl = document.getElementById('systemNotice');
    if (!noticeEl) return;

    if (STATE.systemNotice) {
        noticeEl.textContent = STATE.systemNotice;
        noticeEl.classList.remove('hidden');
    } else {
        noticeEl.textContent = '';
        noticeEl.classList.add('hidden');
    }
}

function showStartGate() {
    const gate = document.getElementById('startGate');
    if (!gate) return;
    STATE.noButtonRunawayStarted = false;
    gate.classList.remove('hidden');
    resetNoButtonPosition();
}

function hideStartGate() {
    const gate = document.getElementById('startGate');
    if (!gate) return;
    gate.classList.add('hidden');
    stopNoButtonRunaway();
    resetNoButtonPosition();
}

function handleStartGateChoice(enableSound) {
    STATE.hasChosenStartGate = true;
    STATE.soundExperienceEnabled = enableSound;

    if (enableSound) {
        STATE.musicEnabled = true;
        localStorage.setItem('musicEnabled', 'true');
        initializeTypingSound();
        unlockTypingAudioContext();
        tryAutoStartMusic(true);
    } else {
        STATE.musicEnabled = false;
        localStorage.setItem('musicEnabled', 'false');
        const audio = document.getElementById('backgroundMusic');
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    }

    updateMusicButton();
    hideStartGate();
    showPhase(STATE.currentPhase);
}

function initializeBackgroundMusic() {
    const audio = document.getElementById('backgroundMusic');
    if (!audio) return;

    audio.volume = CONFIG.music.volume;

    if (STATE.musicEnabled) {
        tryAutoStartMusic(false);
    }
}

function registerMusicUnlockOnFirstInteraction() {
    const unlockMusic = () => {
        if (!STATE.musicEnabled) return;
        tryAutoStartMusic(true);
    };

    ['click', 'touchstart', 'keydown'].forEach((eventName) => {
        document.addEventListener(eventName, unlockMusic, { once: true });
    });
}

function tryAutoStartMusic(fromUserGesture) {
    const audio = document.getElementById('backgroundMusic');
    if (!audio) return;

    audio.muted = false;
    audio.volume = CONFIG.music.volume;

    const playAttempt = audio.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
        playAttempt
            .then(() => {
                unlockTypingAudioContext();
                updateMusicButton();
            })
            .catch(() => {
                // Fallback: many browsers allow muted autoplay even when sound autoplay is blocked.
                audio.muted = true;
                const mutedAttempt = audio.play();

                if (mutedAttempt && typeof mutedAttempt.then === 'function') {
                    mutedAttempt
                        .then(() => {
                            setTimeout(() => {
                                audio.muted = false;
                                audio.volume = CONFIG.music.volume;
                            }, 300);
                            unlockTypingAudioContext();
                            updateMusicButton();
                        })
                        .catch(() => {
                            if (!fromUserGesture) {
                                registerMusicUnlockOnFirstInteraction();
                            }
                        });
                } else if (!fromUserGesture) {
                    registerMusicUnlockOnFirstInteraction();
                }
            });
    }
}

// ============================================================================
// PHASE MANAGEMENT
// ============================================================================

function getRequestedQrId() {
    const params = new URLSearchParams(window.location.search);
    const qrId = Number.parseInt(params.get('r') || '', 10);

    if (!Number.isInteger(qrId)) {
        return null;
    }

    return CONFIG.qrRiddles[qrId] ? qrId : null;
}

function getQrRiddle(qrId) {
    return CONFIG.qrRiddles[qrId] || null;
}

function getSolvedQrCount() {
    return Object.keys(STATE.qrSolved).filter((key) => STATE.qrSolved[key]).length;
}

function buildShuffledQrOrder(total) {
    const order = [];
    for (let index = 1; index <= total; index += 1) {
        order.push(index);
    }

    for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }

    return order;
}

function ensureQrDisplayOrder() {
    const total = Object.keys(CONFIG.qrRiddles).length;

    const hasValidLength = Array.isArray(STATE.qrDisplayOrder) && STATE.qrDisplayOrder.length === total;
    const hasValidValues = hasValidLength && STATE.qrDisplayOrder.every((value) => Number.isInteger(value) && value >= 1 && value <= total);

    if (!hasValidValues) {
        STATE.qrDisplayOrder = buildShuffledQrOrder(total);
    }
}

function isAllQrSolved() {
    return getSolvedQrCount() === Object.keys(CONFIG.qrRiddles).length;
}

function renderQrLetters() {
    const lettersEl = document.getElementById('qrLetters');
    const solvedCountEl = document.getElementById('qrSolvedCount');
    if (!lettersEl || !solvedCountEl) return;

    const total = Object.keys(CONFIG.qrRiddles).length;
    const solved = getSolvedQrCount();

    ensureQrDisplayOrder();

    solvedCountEl.textContent = `${solved} / ${total}`;
    lettersEl.innerHTML = '';

    for (let position = 0; position < total; position += 1) {
        const qrId = STATE.qrDisplayOrder[position];
        const slot = document.createElement('span');
        const isSolved = Boolean(STATE.qrSolved[qrId]);
        slot.className = `qr-letter-slot${isSolved ? ' solved' : ''}`;
        slot.textContent = isSolved ? CONFIG.qrRiddles[qrId].letter : '•';
        slot.setAttribute('aria-label', isSolved ? `Feloldott betű: ${CONFIG.qrRiddles[qrId].letter}` : 'Még zárolt betű');
        lettersEl.appendChild(slot);
    }
}

function setPhase4PanelVisibility({ showRiddle = false, showSolved = false, showFinal = false }) {
    document.getElementById('phase4RiddlePanel').classList.toggle('hidden', !showRiddle);
    document.getElementById('phase4SolvedPanel').classList.toggle('hidden', !showSolved);
    document.getElementById('phase4FinalPanel').classList.toggle('hidden', !showFinal);
}

function showPhase(phaseNum) {
    // Hide all phases
    document.querySelectorAll('.phase').forEach(p => p.classList.remove('active'));

    // Show current phase
    const phaseId = phaseNum === 0 ? 'phase-intro' : 
                    phaseNum <= 6 ? `phase-${phaseNum}` : 
                    'phase-final';
    
    const phaseEl = document.getElementById(phaseId);
    if (phaseEl) {
        phaseEl.classList.add('active');
    }

    // Update progress
    updateProgress(phaseNum);
    updateSystemNotice();

    // Display content
    if (phaseNum === 0) {
        displayIntro();
    } else if (phaseNum === 1) {
        displayPhase1();
    } else if (phaseNum === 2) {
        displayPhase2();
    } else if (phaseNum === 3) {
        displayPhase3();
    } else if (phaseNum === 4) {
        displayPhase4();
    } else if (phaseNum === 5) {
        displayPhase5();
    } else if (phaseNum === 6) {
        displayPhase6();
    } else if (phaseNum === 7) {
        displayFinal();
    }

    // Scroll to content
    setTimeout(() => {
        document.querySelector('.content-area').scrollIntoView({ behavior: 'smooth' });
    }, 50);
}

function nextPhase() {
    STATE.systemNotice = '';
    STATE.currentPhase += 1;
    saveProgress();
    showPhase(STATE.currentPhase);
}

function updateProgress(phaseNum) {
    let progressText = '';
    let percentage = 0;

    if (phaseNum === 0) {
        progressText = 'INICIALIZÁLÁS…';
        percentage = 0;
    } else if (phaseNum === 7) {
        progressText = 'FÁZIS 7 / 7';
        percentage = 100;
    } else if (phaseNum >= 1 && phaseNum <= 6) {
        progressText = `FÁZIS ${phaseNum} / 7`;
        percentage = (phaseNum / 7) * 100;
    }

    document.getElementById('progressText').textContent = progressText;
    document.getElementById('progressFill').style.width = percentage + '%';
}

// ============================================================================
// PHASE DISPLAYS
// ============================================================================

function displayIntro() {
    const msgEl = document.getElementById('introMessage');
    typeMessage(msgEl, CONFIG.texts.intro);
}

function displayPhase1() {
    const msgEl = document.getElementById('phase1Message');
    typeMessage(msgEl, CONFIG.texts.phase1Intro);
    
    const input = document.getElementById('phase1Input');
    if (STATE.answers.crossword) {
        input.value = STATE.answers.crossword;
    }
    input.focus();
}

function displayPhase2() {
    const msgEl = document.getElementById('phase2Message');
    typeMessage(msgEl, CONFIG.texts.phase2Intro);

    const readyBtn = document.getElementById('phase2ReadyBtn');
    const revealEl = document.getElementById('phase2RevealMessage');

    if (STATE.phase2RevealShown) {
        readyBtn.style.display = 'none';
        revealEl.classList.remove('hidden');
        revealEl.textContent = CONFIG.texts.phase2Reveal;
    } else {
        readyBtn.style.display = '';
        revealEl.classList.add('hidden');
        revealEl.textContent = '';
    }
    
    const input = document.getElementById('phase2Input');
    if (STATE.answers.sudoku) {
        input.value = STATE.answers.sudoku;
    }
    input.focus();
}

function revealPhase2Instruction() {
    const readyBtn = document.getElementById('phase2ReadyBtn');
    const revealEl = document.getElementById('phase2RevealMessage');
    if (!readyBtn || !revealEl) return;

    STATE.phase2RevealShown = true;
    saveProgress();

    readyBtn.style.display = 'none';
    revealEl.classList.remove('hidden');
    typeMessage(revealEl, CONFIG.texts.phase2Reveal);
}

function displayPhase3() {
    const msgEl = document.getElementById('phase3Message');
    typeMessage(msgEl, CONFIG.texts.phase3Intro);
    
    const input = document.getElementById('phase3Input');
    if (STATE.answers.cube) {
        input.value = STATE.answers.cube;
    }
    input.focus();
}

function displayPhase4() {
    const msgEl = document.getElementById('phase4Message');
    const qrBoardEl = document.querySelector('.qr-progress-board');
    const qrStatusEl = document.getElementById('phase4QrStatus');

    const requestedQrId = getRequestedQrId();
    const requestedRiddle = getQrRiddle(requestedQrId);
    const isQrSolveMode = Boolean(requestedRiddle) && !STATE.qrSolved[requestedQrId];

    if (isQrSolveMode) {
        msgEl.classList.add('hidden');
        if (qrBoardEl) qrBoardEl.classList.add('hidden');
        if (qrStatusEl) qrStatusEl.classList.add('hidden');
    } else {
        msgEl.classList.remove('hidden');
        if (qrBoardEl) qrBoardEl.classList.remove('hidden');
        if (qrStatusEl) qrStatusEl.classList.remove('hidden');
        typeMessage(msgEl, CONFIG.texts.phase4Intro);
    }

    renderQrLetters();

    const riddleTextEl = document.getElementById('phase4RiddleText');
    const solvedTextEl = document.getElementById('phase4SolvedText');
    const finalTextEl = document.getElementById('phase4FinalText');
    const finalInput = document.getElementById('phase4Input');
    const riddleInput = document.getElementById('phase4RiddleInput');
    const riddleFeedback = document.getElementById('phase4RiddleFeedback');
    const riddleButton = document.getElementById('phase4RiddleBtn');

    if (riddleFeedback) {
        riddleFeedback.textContent = '';
        riddleFeedback.className = 'feedback';
    }

    if (riddleButton) {
        riddleButton.disabled = false;
    }

    qrStatusEl.textContent = requestedRiddle
        ? `Aktív QR-kód: ${requestedQrId} / 7`
        : CONFIG.texts.phase4Idle;

    setPhase4PanelVisibility({
        showRiddle: Boolean(requestedRiddle) && !STATE.qrSolved[requestedQrId],
        showSolved: Boolean(requestedRiddle) && Boolean(STATE.qrSolved[requestedQrId]) && !isQrSolveMode,
        showFinal: isAllQrSolved() && !isQrSolveMode,
    });

    if (requestedRiddle) {
        if (STATE.qrSolved[requestedQrId]) {
            solvedTextEl.textContent = `Ezt a QR-kódot már megoldottad.
A kapott betű: ${requestedRiddle.letter}
Írd fel, ha még nem tetted meg.`;
        } else {
            typeMessage(riddleTextEl, requestedRiddle.question);
            riddleInput.value = '';
            riddleInput.focus();
        }
    } else {
        riddleTextEl.textContent = '';
        solvedTextEl.textContent = '';
    }

    if (isAllQrSolved()) {
        typeMessage(finalTextEl, CONFIG.texts.phase4FinalPrompt);
        if (STATE.answers.final) {
            finalInput.value = STATE.answers.final;
        }
        if (!requestedRiddle) {
            finalInput.focus();
        }
    } else {
        finalTextEl.textContent = '';
        finalInput.value = STATE.answers.final || '';
    }
}

function validateQrRiddleAnswer() {
    const requestedQrId = getRequestedQrId();
    const requestedRiddle = getQrRiddle(requestedQrId);
    const input = document.getElementById('phase4RiddleInput');
    const feedback = document.getElementById('phase4RiddleFeedback');
    const button = document.getElementById('phase4RiddleBtn');

    if (!requestedRiddle || !input || !feedback || !button) {
        return;
    }

    const userAnswer = normalizeWordAnswer(input.value).replace(/\s+/g, '');
    const expectedAnswers = (Array.isArray(requestedRiddle.answer) ? requestedRiddle.answer : [requestedRiddle.answer])
        .map((answer) => normalizeWordAnswer(answer).replace(/\s+/g, ''));

    if (!userAnswer) {
        showFeedback(feedback, 'Válasz szükséges.', 'error');
        return;
    }

    button.disabled = true;
    showFeedback(feedback, 'Feldolgozás…', 'processing');

    setTimeout(() => {
        if (expectedAnswers.includes(userAnswer)) {
            STATE.qrSolved[requestedQrId] = true;
            saveProgress();
            showFeedback(feedback, `✓ Helyes! A kapott betű: ${requestedRiddle.letter}`, 'success');
            setTimeout(() => {
                window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash || ''}`);
                showPhase(STATE.currentPhase);
            }, 900);
        } else {
            showFeedback(feedback, '✗ Helytelen válasz.', 'error');
            button.disabled = false;
        }
    }, 500);
}

function skipQrForTesting() {
    Object.keys(CONFIG.qrRiddles).forEach((key) => {
        STATE.qrSolved[key] = true;
    });

    saveProgress();

    window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash || ''}`);
    showPhase(STATE.currentPhase);
}

function displayFinal() {
    const msgEl = document.getElementById('finalMessage');
    typeMessage(msgEl, CONFIG.texts.successIntro);

    // Envelope reveal
    const envelopeEl = document.getElementById('envelopeText');
    typeMessage(envelopeEl, CONFIG.texts.finalMessage);

    // Final closing
    const closingEl = document.getElementById('finalClosing');
    setTimeout(() => {
        typeMessage(closingEl, CONFIG.texts.closingMessage);
    }, 2000);
}

function displayPhase5() {
    const msgEl = document.getElementById('phase5Message');
    typeMessage(msgEl, CONFIG.texts.phase5Intro);

    const input = document.getElementById('phase5Input');
    if (STATE.answers.anagram) {
        input.value = STATE.answers.anagram;
    }
    input.focus();
}

function getPhase6Setting(key) {
    const value = localStorage.getItem(key);
    if (!value) return null;

    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}

function displayPhase6() {
    const msgEl = document.getElementById('phase6Message');
    const imageEl = document.getElementById('phase6Image');
    const placeholderEl = document.getElementById('phase6ImagePlaceholder');

    typeMessage(msgEl, CONFIG.texts.phase6Intro);

    const imageSrc = getPhase6Setting('phase6ImageSrc') || '../assets/bebe.jfif';
    if (imageSrc) {
        imageEl.src = imageSrc;
        imageEl.classList.remove('hidden');
        placeholderEl.textContent = '';
    } else {
        imageEl.removeAttribute('src');
        imageEl.classList.add('hidden');
        placeholderEl.textContent = CONFIG.texts.phase6MissingImage;
    }

    const input = document.getElementById('phase6Input');
    if (STATE.answers.imageRecognition) {
        input.value = STATE.answers.imageRecognition;
    }
    input.focus();
}

// ============================================================================
// VALIDATION
// ============================================================================

function validateAnswer(phaseNum) {
    const inputId = `phase${phaseNum}Input`;
    const feedbackId = `phase${phaseNum}Feedback`;
    const buttonId = `phase${phaseNum}Btn`;
    
    const input = document.getElementById(inputId);
    const feedback = document.getElementById(feedbackId);
    const button = document.getElementById(buttonId);
    
    if (!input) return;

    const userAnswer = input.value.trim().toUpperCase();

    if (!userAnswer) {
        showFeedback(feedback, 'Válasz szükséges.', 'error');
        return;
    }

    if (phaseNum === 4 && !isAllQrSolved()) {
        showFeedback(feedback, 'Előbb mind a 7 QR-találós kérdést meg kell oldanod.', 'error');
        return;
    }

    // Disable button during validation
    button.disabled = true;
    showFeedback(feedback, 'Feldolgozás…', 'processing');

    // Simulate processing delay
    setTimeout(() => {
        const isCorrect = checkAnswer(phaseNum, userAnswer);

        if (isCorrect) {
            // Store answer
            if (phaseNum === 1) STATE.answers.crossword = userAnswer;
            if (phaseNum === 2) STATE.answers.sudoku = userAnswer;
            if (phaseNum === 3) STATE.answers.cube = userAnswer;
            if (phaseNum === 4) STATE.answers.final = userAnswer;
            if (phaseNum === 5) STATE.answers.anagram = userAnswer;
            if (phaseNum === 6) STATE.answers.imageRecognition = userAnswer;

            saveProgress();

            showFeedback(feedback, '✓ Helyes! Folytatás…', 'success');

            // Auto-advance after delay
            setTimeout(() => {
                nextPhase();
            }, 1500);
        } else {
            showFeedback(feedback, '✗ Helytelen válasz.', 'error');
            button.disabled = false;
        }
    }, 600);
}

function checkAnswer(phaseNum, userAnswer) {
    if (phaseNum === 1) {
        return isMatchingTwoWordAnswer(userAnswer, CONFIG.answers.crossword);
    } else if (phaseNum === 2) {
        return userAnswer === CONFIG.answers.sudoku;
    } else if (phaseNum === 3) {
        return userAnswer === CONFIG.answers.cube;
    } else if (phaseNum === 4) {
        return isAllQrSolved() && userAnswer === CONFIG.answers.final;
    } else if (phaseNum === 5) {
        return normalizeWordAnswer(userAnswer).replace(/\s+/g, '') === normalizeWordAnswer(CONFIG.answers.anagram).replace(/\s+/g, '');
    } else if (phaseNum === 6) {
        const dynamicExpected = getPhase6Setting('phase6ImageAnswer');
        const expectedAnswer = dynamicExpected || CONFIG.answers.imageRecognition;
        return normalizeWordAnswer(userAnswer).replace(/\s+/g, '') === normalizeWordAnswer(expectedAnswer).replace(/\s+/g, '');
    }
    return false;
}

function getHintKey(phaseNum) {
    const keys = { 1: 'crossword', 2: 'sudoku', 3: 'cube', 4: 'final', 5: 'anagram', 6: 'imageRecognition' };
    return keys[phaseNum] || 'final';
}

function showHint(phaseNum) {
    if (phaseNum === 6) {
        return;
    }

    if (phaseNum === 4) {
        const requestedQrId = getRequestedQrId();
        const requestedRiddle = getQrRiddle(requestedQrId);
        const qrFeedback = document.getElementById('phase4RiddleFeedback');

        if (requestedRiddle && !STATE.qrSolved[requestedQrId] && qrFeedback) {
            showFeedback(qrFeedback, `Tipp: ${requestedRiddle.hint}`, 'hint');
            return;
        }
    }

    const feedback = document.getElementById(`phase${phaseNum}Feedback`);
    if (!feedback) return;

    const hintKey = getHintKey(phaseNum);
    const hintsForPhase = CONFIG.hints[hintKey];
    if (!Array.isArray(hintsForPhase) || hintsForPhase.length === 0) return;

    const currentLevel = STATE.hintLevels[phaseNum] || 0;
    const hintIndex = Math.min(currentLevel, hintsForPhase.length - 1);
    const hintText = hintsForPhase[hintIndex];

    showFeedback(feedback, `Tipp ${hintIndex + 1}/${hintsForPhase.length}: ${hintText}`, 'hint');

    if (currentLevel < hintsForPhase.length - 1) {
        STATE.hintLevels[phaseNum] = currentLevel + 1;
        saveProgress();
    }
}

function normalizeWordAnswer(value) {
    return value
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\p{L}\s]/gu, ' ')
        .replace(/\s+/g, ' ');
}

function isMatchingTwoWordAnswer(userAnswer, expectedAnswer) {
    const normalizedUser = normalizeWordAnswer(userAnswer);
    const normalizedExpected = normalizeWordAnswer(expectedAnswer);

    const userWords = normalizedUser.split(' ').filter(Boolean);
    const expectedWords = normalizedExpected.split(' ').filter(Boolean);

    if (userWords.length !== expectedWords.length) {
        return false;
    }

    return userWords.every((word, index) => word === expectedWords[index]);
}

function showFeedback(element, message, type) {
    element.textContent = message;
    element.className = `feedback show ${type}`;
}

// ============================================================================
// TEXT EFFECTS
// ============================================================================

function typeMessage(element, text, speed = CONFIG.typingSpeed) {
    element.textContent = '';
    element.innerHTML = '';
    let index = 0;

    function type() {
        if (index < text.length) {
            const nextChar = text[index];
            element.textContent += nextChar;
            playTypingTick(nextChar);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

function playTypingTick(char) {
    if (!CONFIG.typingSound.enabled) return;
    if (!STATE.soundExperienceEnabled) return;
    if (!typingAudioContext) return;
    if (!STATE.typingAudioUnlocked && typingAudioContext.state !== 'running') return;
    if (!char || /\s/.test(char)) return;

    const now = performance.now();
    if (now - STATE.typingLastTickAt < CONFIG.typingSound.minIntervalMs) {
        return;
    }
    STATE.typingLastTickAt = now;

    try {
        const currentTime = typingAudioContext.currentTime;
        const oscillator = typingAudioContext.createOscillator();
        const gainNode = typingAudioContext.createGain();

        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(1800, currentTime);

        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(CONFIG.typingSound.volume, currentTime + 0.002);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, currentTime + 0.03);

        oscillator.connect(gainNode);
        gainNode.connect(typingAudioContext.destination);

        oscillator.start(currentTime);
        oscillator.stop(currentTime + 0.03);
    } catch (e) {
        // Silent fail to keep typing animation stable.
    }
}

function toggleMusic() {
    STATE.musicEnabled = !STATE.musicEnabled;

    if (STATE.musicEnabled) {
        STATE.soundExperienceEnabled = true;
    }

    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        if (STATE.musicEnabled) {
            initializeTypingSound();
            unlockTypingAudioContext();
            tryAutoStartMusic(true);
        } else {
            audio.pause();
        }
    }

    updateMusicButton();
    localStorage.setItem('musicEnabled', STATE.musicEnabled);
}

function updateMusicButton() {
    const btn = document.getElementById('musicToggle');
    if (!btn) return;

    if (STATE.musicEnabled) {
        btn.classList.add('active');
    } else {
        btn.classList.remove('active');
    }
}

// ============================================================================
// PERSISTENCE
// ============================================================================

function saveProgress() {
    const progress = {
        phase: STATE.currentPhase,
        answers: STATE.answers,
        hintLevels: STATE.hintLevels,
        qrSolved: STATE.qrSolved,
        qrDisplayOrder: STATE.qrDisplayOrder,
    };
    localStorage.setItem('missionProgress', JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem('missionProgress');
    if (saved) {
        try {
            const progress = JSON.parse(saved);
            STATE.currentPhase = progress.phase || 0;
            STATE.answers = { ...STATE.answers, ...(progress.answers || {}) };
            STATE.hintLevels = { ...STATE.hintLevels, ...(progress.hintLevels || {}) };
            STATE.qrSolved = progress.qrSolved || {};
            STATE.qrDisplayOrder = progress.qrDisplayOrder || [];
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }

    ensureQrDisplayOrder();

    const musicSaved = localStorage.getItem('musicEnabled');
    if (musicSaved !== null) {
        STATE.musicEnabled = musicSaved === 'true';
    }
}

function resetProgress() {
    if (confirm('Valóban visszaállítod a kezdethez?')) {
        localStorage.removeItem('missionProgress');
        localStorage.removeItem('musicEnabled');
        STATE.currentPhase = 0;
        STATE.answers = {
            crossword: null,
            sudoku: null,
            cube: null,
            final: null,
            anagram: null,
            imageRecognition: null,
        };
        STATE.hintLevels = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
            6: 0,
        };
        STATE.qrSolved = {};
        STATE.qrDisplayOrder = buildShuffledQrOrder(Object.keys(CONFIG.qrRiddles).length);
        STATE.phase2RevealShown = false;
        STATE.systemNotice = '';
        STATE.musicEnabled = CONFIG.music.enabled;

        const audio = document.getElementById('backgroundMusic');
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }

        updateMusicButton();
        initializeBackgroundMusic();
        showPhase(0);
    }
}

function restartMission() {
    resetProgress();
}

let typingAudioContext = null;

function unlockTypingAudioContext() {
    if (!typingAudioContext) return;

    typingAudioContext.resume().then(() => {
        STATE.typingAudioUnlocked = typingAudioContext.state === 'running';
    }).catch(() => {
        STATE.typingAudioUnlocked = false;
    });
}

function initializeTypingSound() {
    if (!CONFIG.typingSound.enabled) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
        typingAudioContext = new AudioContextClass();

        if (typingAudioContext.state === 'running') {
            STATE.typingAudioUnlocked = true;
            return;
        }

        unlockTypingAudioContext();

        ['click', 'touchstart', 'keydown'].forEach((eventName) => {
            document.addEventListener(eventName, unlockTypingAudioContext, { once: true });
        });
    } catch (e) {
        typingAudioContext = null;
    }
}

function setupRunawayNoButton() {
    const noBtn = document.getElementById('startNoBtn');
    if (!noBtn) return;

    const onNoButtonAttempt = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!STATE.noButtonRunawayStarted) {
            STATE.noButtonRunawayStarted = true;
            startNoButtonRunaway();
            return;
        }

        moveNoButtonToRandomPosition();
    };

    noBtn.addEventListener('click', onNoButtonAttempt);
    noBtn.addEventListener('pointerdown', onNoButtonAttempt);
    noBtn.addEventListener('mouseenter', () => {
        if (STATE.noButtonRunawayStarted) {
            moveNoButtonToRandomPosition();
        }
    });
    noBtn.addEventListener('touchstart', onNoButtonAttempt, { passive: false });
    noBtn.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            onNoButtonAttempt(event);
        }
    });

    window.addEventListener('resize', () => {
        const gate = document.getElementById('startGate');
        if (gate && !gate.classList.contains('hidden')) {
            moveNoButtonToRandomPosition();
        }
    });
}

function startNoButtonRunaway() {
    stopNoButtonRunaway();
    moveNoButtonToRandomPosition();

    const moveInterval = window.innerWidth <= 640 ? 1250 : 850;
    STATE.noButtonRunawayInterval = setInterval(() => {
        moveNoButtonToRandomPosition();
    }, moveInterval);
}

function stopNoButtonRunaway() {
    if (STATE.noButtonRunawayInterval) {
        clearInterval(STATE.noButtonRunawayInterval);
        STATE.noButtonRunawayInterval = null;
    }
}

function resetNoButtonPosition() {
    const noBtn = document.getElementById('startNoBtn');
    if (!noBtn) return;

    noBtn.classList.remove('runaway-no-btn');
    noBtn.style.left = '';
    noBtn.style.top = '';
}

function moveNoButtonToRandomPosition() {
    const gate = document.getElementById('startGate');
    const card = document.querySelector('.start-gate-card');
    const noBtn = document.getElementById('startNoBtn');
    if (!gate || !noBtn) return;
    if (gate.classList.contains('hidden')) return;

    noBtn.classList.add('runaway-no-btn');

    const margin = window.innerWidth <= 640 ? 10 : 16;
    const buttonRect = noBtn.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const maxX = Math.max(margin, viewportWidth - buttonRect.width - margin);
    const maxY = Math.max(margin, viewportHeight - buttonRect.height - margin);

    let randomX = margin;
    let randomY = margin;

    const cardRect = card ? card.getBoundingClientRect() : null;
    const avoidPadding = window.innerWidth <= 640 ? 14 : 20;
    let attempts = 0;

    do {
        randomX = Math.floor(Math.random() * (maxX - margin + 1)) + margin;
        randomY = Math.floor(Math.random() * (maxY - margin + 1)) + margin;
        attempts += 1;

        if (!cardRect) {
            break;
        }

        const candidateLeft = randomX;
        const candidateTop = randomY;
        const candidateRight = candidateLeft + buttonRect.width;
        const candidateBottom = candidateTop + buttonRect.height;

        const overlapsCard = !(
            candidateRight < cardRect.left - avoidPadding ||
            candidateLeft > cardRect.right + avoidPadding ||
            candidateBottom < cardRect.top - avoidPadding ||
            candidateTop > cardRect.bottom + avoidPadding
        );

        if (!overlapsCard) {
            break;
        }
    } while (attempts < 30);

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}
