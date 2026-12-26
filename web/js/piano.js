// ===================== PIANO STUDIO & CANCIONERO (ESTILO CIFRACLUB) =====================
// Herramienta práctica de referencia: acordes, posicionamiento de dedos (MI/MD),
// teclado interactivo con síntesis Web Audio, parser CifraClub, transposición y traductor Do-Re-Mi.

const PIANO_NOTES = [
    { pc: 0,  en: 'C',  es: 'Do',   enFlat: 'C',  esFlat: 'Do',   black: false },
    { pc: 1,  en: 'C#', es: 'Do#',  enFlat: 'Db', esFlat: 'Reb',  black: true  },
    { pc: 2,  en: 'D',  es: 'Re',   enFlat: 'D',  esFlat: 'Re',   black: false },
    { pc: 3,  en: 'D#', es: 'Re#',  enFlat: 'Eb', esFlat: 'Mib',  black: true  },
    { pc: 4,  en: 'E',  es: 'Mi',   enFlat: 'E',  esFlat: 'Mi',   black: false },
    { pc: 5,  en: 'F',  es: 'Fa',   enFlat: 'F',  esFlat: 'Fa',   black: false },
    { pc: 6,  en: 'F#', es: 'Fa#',  enFlat: 'Gb', esFlat: 'Solb', black: true  },
    { pc: 7,  en: 'G',  es: 'Sol',  enFlat: 'G',  esFlat: 'Sol',  black: false },
    { pc: 8,  en: 'G#', es: 'Sol#', enFlat: 'Ab', esFlat: 'Lab',  black: true  },
    { pc: 9,  en: 'A',  es: 'La',   enFlat: 'A',  esFlat: 'La',   black: false },
    { pc: 10, en: 'A#', es: 'La#',  enFlat: 'Bb', esFlat: 'Sib',  black: true  },
    { pc: 11, en: 'B',  es: 'Si',   enFlat: 'B',  esFlat: 'Si',   black: false },
];

const PIANO_CHORD_TYPES = [
    { id: '',      label: 'Mayor',            shortEs: '',      shortEn: '',      intervals: [0, 4, 7],      desc: 'Sonido alegre, abierto y estable (3 teclas).' },
    { id: 'm',     label: 'Menor',            shortEs: 'm',     shortEn: 'm',     intervals: [0, 3, 7],      desc: 'Sonido emotivo, melancólico o íntimo (3 teclas).' },
    { id: '7',     label: 'Séptima (7)',      shortEs: '7',     shortEn: '7',     intervals: [0, 4, 7, 10],  desc: 'Crea tensión que pide resolver al siguiente acorde.' },
    { id: 'maj7',  label: 'Séptima Mayor',    shortEs: 'maj7',  shortEn: 'maj7',  intervals: [0, 4, 7, 11],  desc: 'Sonido soñador, anime / lo-fi / jazz suave.' },
    { id: 'm7',    label: 'Menor 7 (m7)',     shortEs: 'm7',    shortEn: 'm7',    intervals: [0, 3, 7, 10],  desc: 'Menor más suave y cálido, muy común en J-Pop y R&B.' },
    { id: 'sus2',  label: 'Suspendido 2',     shortEs: 'sus2',  shortEn: 'sus2',  intervals: [0, 2, 7],      desc: 'Abierto y cristalino, reemplaza la 3ª por la 2ª nota.' },
    { id: 'sus4',  label: 'Suspendido 4',     shortEs: 'sus4',  shortEn: 'sus4',  intervals: [0, 5, 7],      desc: 'Suspenso luminoso antes de caer al acorde mayor.' },
    { id: 'add9',  label: 'Add9',             shortEs: 'add9',  shortEn: 'add9',  intervals: [0, 4, 7, 14],  desc: 'Acorde mayor con una nota aguda extra muy expresiva.' },
    { id: '6',     label: 'Sexta (6)',        shortEs: '6',     shortEn: '6',     intervals: [0, 4, 7, 9],   desc: 'Cálido y nostálgico.' },
    { id: 'm6',    label: 'Menor 6 (m6)',     shortEs: 'm6',    shortEn: 'm6',    intervals: [0, 3, 7, 9],   desc: 'Misterioso y cinematográfico.' },
    { id: 'dim',   label: 'Disminuido (dim)', shortEs: 'dim',   shortEn: 'dim',   intervals: [0, 3, 6],      desc: 'Tenso, dramático, sirve de puente entre dos acordes.' },
    { id: 'm7b5',  label: 'Semidisminuido',   shortEs: 'm7b5',  shortEn: 'm7b5',  intervals: [0, 3, 6, 10],  desc: 'Acorde puente muy usado en bandas sonoras japonesas.' },
    { id: 'aug',   label: 'Aumentado (aug)',  shortEs: 'aug',   shortEn: 'aug',   intervals: [0, 4, 8],      desc: 'Flotante e inquieto.' },
    { id: '5',     label: 'Quinta (5)',       shortEs: '5',     shortEn: '5',     intervals: [0, 7],         desc: 'Solo 2 notas (raíz + quinta), potente y súper fácil.' },
];

const PIANO_FINGER_NAMES = {
    1: 'Pulgar',
    2: 'Índice',
    3: 'Medio',
    4: 'Anular',
    5: 'Meñique'
};

// Computer keyboard mapping (2 octaves starting at C4 = MIDI 60)
const PIANO_KB_SHORTCUTS = {
    'a': 60, 'w': 61, 's': 62, 'e': 63, 'd': 64, 'f': 65,
    't': 66, 'g': 67, 'y': 68, 'h': 69, 'u': 70, 'j': 71,
    'k': 72, 'o': 73, 'l': 74, 'p': 75, ';': 76, 'ñ': 76
};

const pianoState = {
    subTab: 'songbook', // 'songbook' | 'chords' | 'guide'
    notation: localStorage.getItem('nicole_piano_notation') || 'dual', // 'dual' | 'es' | 'en'
    handMode: localStorage.getItem('nicole_piano_hand') || 'both', // 'left' | 'right' | 'both'
    diagramHand: localStorage.getItem('nicole_piano_diag_hand') || 'left', // 'left' | 'right'
    autoVoiceLeading: localStorage.getItem('nicole_piano_autovl') !== '0', // Automatic recommended inversion ON by default!
    manualInvOverride: null,
    sustain: true,
    // Chord Explorer state
    rootPc: 9,          // Default: La / A (matches In The Pool!)
    chordType: '',      // Mayor
    inversion: 0,       // 0 = Fundamental, 1 = 1ª inv, 2 = 2ª inv, 3 = 3ª inv
    slashBassPc: null,  // Optional bass note PC (e.g. D/F#)
    identifyMode: false,
    identifyMidis: [],
    activeFlashMidis: new Set(),
    // Songbook state
    songs: [],
    progressions: [],
    selectedSongId: null,
    songViewMode: 'coach', // 'coach' (Paso a Paso) | 'full' (Canción Completa)
    coachPartIdx: 0,
    coachStage: 1,         // 1: MD nota a nota | 2: MI acordes reales | 3: Ambas manos juntas
    coachNoteIdx: 0,
    coachChordIdx: 0,
    playbackTimers: [],
    isPlayingDemo: false,
    playingLabel: '',
    songFilter: 'all',  // 'all' | 'learning' | 'wishlist' | 'mastered' | 'fav'
    songSearch: '',
    liveTranspose: null, // overrides song.transpose_semitones while inspecting
    inspectorChordStr: 'A',
    inspectorOpen: true,
    // Practice tools (Auto-scroll & Metronome)
    autoScrollActive: false,
    autoScrollSpeed: 1, // 1, 2, 3
    autoScrollTimer: null,
    metroActive: false,
    metroBpm: 84,
    metroBeats: 3,
    metroCurrentBeat: 0,
    metroTimer: null,
    // Quick translator
    translatorInput: 'G# - A - G# - A - G#   |   Acordes: A   F#m   E',
    kbListenerBound: false,
};

// ===================== CLEANUP TIMERS ON TAB EXIT =====================
function cleanupPianoResources() {
    if (pianoState.autoScrollTimer) {
        clearInterval(pianoState.autoScrollTimer);
        pianoState.autoScrollTimer = null;
    }
    pianoState.autoScrollActive = false;
    if (pianoState.metroTimer) {
        clearInterval(pianoState.metroTimer);
        pianoState.metroTimer = null;
    }
    pianoState.metroActive = false;
    pianoState.metroCurrentBeat = 0;
    pianoStopDemoPlayback(false);
}

function pianoStopDemoPlayback(repaint = true) {
    if (Array.isArray(pianoState.playbackTimers)) {
        pianoState.playbackTimers.forEach(t => clearTimeout(t));
    }
    pianoState.playbackTimers = [];
    pianoState.isPlayingDemo = false;
    pianoState.playingLabel = '';
    document.querySelectorAll('.is-playing-beat, .is-playing-part').forEach(el => {
        el.classList.remove('is-playing-beat', 'is-playing-part');
    });
    if (repaint) pianoPaintWorkspace();
}

// ===================== MUSIC THEORY & PARSER =====================
function pianoMod12(n) {
    return ((n % 12) + 12) % 12;
}

function pianoPcName(pc, mode = null, preferFlat = false) {
    const m = mode || pianoState.notation || 'dual';
    const info = PIANO_NOTES[pianoMod12(pc)];
    const es = preferFlat ? info.esFlat : info.es;
    const en = preferFlat ? info.enFlat : info.en;
    if (m === 'es') return es;
    if (m === 'en') return en;
    return `${es} (${en})`;
}

function pianoParseNoteRoot(raw) {
    if (!raw) return null;
    const s = raw.trim();
    const map = [
        ['solb', 6, true], ['sol#', 8, false], ['sol', 7, false],
        ['reb', 1, true],  ['re#', 3, false],  ['re', 2, false],
        ['mib', 3, true],  ['mi#', 5, false],  ['mi', 4, false],
        ['fab', 4, true],  ['fa#', 6, false],  ['fa', 5, false],
        ['lab', 8, true],  ['la#', 10, false], ['la', 9, false],
        ['sib', 10, true], ['si#', 0, false],  ['si', 11, false],
        ['dob', 11, true], ['do#', 1, false],  ['do', 0, false],
        ['c#', 1, false],  ['db', 1, true],    ['c', 0, false],
        ['d#', 3, false],  ['eb', 3, true],    ['d', 2, false],
        ['fb', 4, true],   ['e#', 5, false],   ['e', 4, false],
        ['f#', 6, false],  ['gb', 6, true],    ['f', 5, false],
        ['g#', 8, false],  ['ab', 8, true],    ['g', 7, false],
        ['a#', 10, false], ['bb', 10, true],   ['a', 9, false],
        ['cb', 11, true],  ['b#', 0, false],   ['b', 11, false],
    ];
    const lower = s.toLowerCase().replace(/♯/g, '#').replace(/♭/g, 'b');
    for (const [prefix, pc, isFlat] of map) {
        if (lower.startsWith(prefix)) {
            // Ensure Spanish words like "Do" don't falsely match English "D" + "o"
            return { pc, preferFlat: isFlat, consumed: prefix.length };
        }
    }
    return null;
}

function pianoNormalizeQuality(qRaw) {
    let q = (qRaw || '').trim();
    if (!q) return '';
    const ql = q.toLowerCase().replace(/\s+/g, '');
    if (ql === 'mayor' || ql === 'maj' || ql === 'major') return '';
    if (ql === 'm' || ql === 'min' || ql === 'menor' || ql === '-') return 'm';
    if (ql === '7') return '7';
    if (ql === 'maj7' || ql === '7m' || ql === '7+' || ql === 'Δ' || ql === 'Δ7' || q === 'M7') return 'maj7';
    if (ql === 'm7' || ql === 'min7' || ql === '-7' || ql === 'menor7') return 'm7';
    if (ql === 'sus2' || ql === '2') return 'sus2';
    if (ql === 'sus4' || ql === 'sus' || ql === '4') return 'sus4';
    if (ql === 'add9' || ql === '9' || ql === 'add2') return 'add9';
    if (ql === 'm9' || ql === 'madd9') return 'm7';
    if (ql === '6' || ql === 'maj6') return '6';
    if (ql === 'm6' || ql === 'min6') return 'm6';
    if (ql === 'dim' || ql === '°' || ql === 'o' || ql === 'dim7') return 'dim';
    if (ql === 'm7b5' || ql === 'ø' || ql === 'm7(b5)') return 'm7b5';
    if (ql === 'aug' || ql === '+' || ql === '5+' || ql === '(#5)') return 'aug';
    if (ql === '5') return '5';
    return null;
}

function pianoParseChord(token) {
    if (!token || typeof token !== 'string') return null;
    const cleaned = token.trim().replace(/^[\(\[\|]+|[\)\]\|,\.;:]+$/g, '');
    if (!cleaned || cleaned.length > 16) return null;

    // Require standard musical capitalization if 1-letter English or Spanish note
    // so normal Spanish words like "de", "la", "mi", "si", "sol", "do" inside lyrics aren't misread unless capitalized!
    const firstChar = cleaned[0];
    if (firstChar !== firstChar.toUpperCase()) return null;

    const slashParts = cleaned.split('/');
    if (slashParts.length > 2) return null;

    const mainPart = slashParts[0].trim();
    const rootRes = pianoParseNoteRoot(mainPart);
    if (!rootRes) return null;

    const rest = mainPart.slice(rootRes.consumed);
    const qual = pianoNormalizeQuality(rest);
    if (qual === null) return null;

    let bassPc = null;
    let bassFlat = false;
    if (slashParts.length === 2) {
        const bPart = slashParts[1].trim();
        if (!bPart || bPart[0] !== bPart[0].toUpperCase()) return null;
        const bRes = pianoParseNoteRoot(bPart);
        if (!bRes || bRes.consumed !== bPart.replace(/♯/g, '#').replace(/♭/g, 'b').length) return null;
        bassPc = bRes.pc;
        bassFlat = bRes.preferFlat;
    }

    const typeObj = PIANO_CHORD_TYPES.find(t => t.id === qual) || PIANO_CHORD_TYPES[0];
    return {
        rootPc: rootRes.pc,
        preferFlat: rootRes.preferFlat,
        quality: typeObj.id,
        typeObj,
        bassPc,
        bassFlat,
        raw: cleaned
    };
}

function pianoFormatChordSymbol(parsed, semitoneShift = 0, notationMode = null) {
    if (!parsed) return '';
    const mode = notationMode || pianoState.notation || 'dual';
    const rootPc = pianoMod12(parsed.rootPc + semitoneShift);
    const bassPc = parsed.bassPc !== null ? pianoMod12(parsed.bassPc + semitoneShift) : null;
    const nInfo = PIANO_NOTES[rootPc];
    const bInfo = bassPc !== null ? PIANO_NOTES[bassPc] : null;

    const q = parsed.quality;
    const enSym = (parsed.preferFlat && semitoneShift === 0 ? nInfo.enFlat : nInfo.en) + q +
                  (bInfo ? '/' + (parsed.bassFlat && semitoneShift === 0 ? bInfo.enFlat : bInfo.en) : '');
    const esSym = (parsed.preferFlat && semitoneShift === 0 ? nInfo.esFlat : nInfo.es) + q +
                  (bInfo ? '/' + (parsed.bassFlat && semitoneShift === 0 ? bInfo.esFlat : bInfo.es) : '');

    if (mode === 'en') return enSym;
    if (mode === 'es') return esSym;
    return esSym === enSym ? enSym : `${esSym} (${enSym})`;
}

function pianoFormatChordCompact(parsed, semitoneShift = 0, notationMode = null) {
    if (!parsed) return '';
    const mode = notationMode || pianoState.notation || 'dual';
    if (mode === 'es') return pianoFormatChordSymbol(parsed, semitoneShift, 'es');
    if (mode === 'en') return pianoFormatChordSymbol(parsed, semitoneShift, 'en');
    // In dual mode inside dense Cifra lines, keep readable "La/A" or "Fa#m (F#m)"
    return pianoFormatChordSymbol(parsed, semitoneShift, 'dual');
}

// Compute MIDI notes for a chord in comfortable central piano register + ergonomic fingering
function pianoBuildChordVoicing(rootPc, qualityId, inversion = 0, slashBassPc = null) {
    const typeObj = PIANO_CHORD_TYPES.find(t => t.id === qualityId) || PIANO_CHORD_TYPES[0];
    const baseIntervals = [...typeObj.intervals];
    const n = baseIntervals.length;
    const inv = ((inversion % n) + n) % n;

    // Build right-hand / main chord starting around C4 (MIDI 60) or F3..E4 so it sits dead-center
    let baseMidi = 60 + pianoMod12(rootPc);
    if (baseMidi > 67) baseMidi -= 12; // Keep G, G#, A, A#, B rooted at G3..B3 so inversions don't fly too high

    let notes = baseIntervals.map(iv => baseMidi + iv);
    for (let i = 0; i < inv; i++) {
        notes[0] += 12;
        notes.sort((a, b) => a - b);
    }
    // Keep chord centered around C4-E5 (MIDI 55..79)
    while (notes[0] < 53) notes = notes.map(m => m + 12);
    while (notes[notes.length - 1] > 81) notes = notes.map(m => m - 12);

    // Left-hand chord (1 octave lower, or comfortable C3..E4 register)
    let lhNotes = notes.map(m => m - 12);
    while (lhNotes[0] < 48) lhNotes = lhNotes.map(m => m + 12);

    // Bass single note for Easy Mode or Slash Chord (C3..B3 = MIDI 48..59)
    const targetBassPc = slashBassPc !== null ? pianoMod12(slashBassPc) : pianoMod12(rootPc);
    let bassMidi = 48 + targetBassPc;
    if (bassMidi >= lhNotes[0] && bassMidi - 12 >= 48) {
        bassMidi -= 12;
    }

    const rhFingers = pianoComputeFingering(notes, 'right');
    const lhFingers = pianoComputeFingering(lhNotes, 'left');

    return {
        rootPc: pianoMod12(rootPc),
        qualityId: typeObj.id,
        typeObj,
        inversion: inv,
        maxInversions: n,
        slashBassPc,
        rhMidis: notes,
        lhMidis: lhNotes,
        bassMidi,
        rhFingers, // array matching rhMidis, e.g. [1, 3, 5]
        lhFingers, // array matching lhMidis, e.g. [5, 3, 1]
    };
}

// Ergonomic conservatory-standard piano fingering calculator
function pianoComputeFingering(midis, hand = 'right') {
    const count = midis.length;
    if (count === 0) return [];
    if (count === 1) return [hand === 'right' ? 1 : 2];
    if (count === 2) return hand === 'right' ? [1, 5] : [5, 1];

    if (count === 3) {
        const d1 = midis[1] - midis[0];
        const d2 = midis[2] - midis[1];
        if (hand === 'right') {
            // 1st inversion triad (e.g. d1=3, d2=5 or d1=4, d2=5): gap is between middle and top -> 1-2-5!
            if (d2 >= 5 && d1 <= 4) return [1, 2, 5];
            return [1, 3, 5];
        } else {
            // Left hand: 2nd inversion triad (d1>=5, d2<=4): gap is between pinky and middle -> 5-2-1!
            if (d1 >= 5 && d2 <= 4) return [5, 2, 1];
            return [5, 3, 1];
        }
    }

    if (count === 4) {
        const d1 = midis[1] - midis[0];
        const d3 = midis[3] - midis[2];
        if (hand === 'right') {
            if (d1 <= 2 && d3 <= 4) return [1, 2, 4, 5];
            return [1, 2, 3, 5];
        } else {
            if (d1 <= 3 && (midis[2] - midis[1]) >= 4) return [5, 4, 2, 1];
            return [5, 3, 2, 1];
        }
    }

    return hand === 'right'
        ? [1, 2, 3, 4, 5].slice(0, count)
        : [5, 4, 3, 2, 1].slice(0, count);
}

// Reverse chord identifier ("¿Qué acorde estoy tocando?")
function pianoIdentifyChordFromMidis(midis) {
    if (!midis || midis.length < 2) return null;
    const sorted = [...new Set(midis)].sort((a, b) => a - b);
    const pcs = [...new Set(sorted.map(m => pianoMod12(m)))];
    if (pcs.length < 2) return null;
    const lowestPc = pianoMod12(sorted[0]);

    let bestMatch = null;
    for (let root = 0; root < 12; root++) {
        const relSet = new Set(pcs.map(p => pianoMod12(p - root)));
        for (const ct of PIANO_CHORD_TYPES) {
            const targetSet = new Set(ct.intervals.map(iv => pianoMod12(iv)));
            if (targetSet.size === relSet.size && [...targetSet].every(x => relSet.has(x))) {
                const isRootBass = (root === lowestPc);
                const candidate = {
                    rootPc: root,
                    quality: ct.id,
                    typeObj: ct,
                    bassPc: isRootBass ? null : lowestPc,
                    isInversion: !isRootBass
                };
                if (isRootBass) return candidate; // Exact root position match wins immediately
                if (!bestMatch) bestMatch = candidate;
            }
        }
    }
    return bestMatch;
}

// ===================== WARM WEB AUDIO PIANO SYNTH =====================
function pianoGetAudioCtx() {
    try {
        if (typeof unlockAudioOnUserTap === 'function') unlockAudioOnUserTap();
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!window.__sharedAudioCtx) {
            window.__sharedAudioCtx = new AudioCtx();
        }
        if (window.__sharedAudioCtx.state === 'suspended') {
            window.__sharedAudioCtx.resume();
        }
        return window.__sharedAudioCtx;
    } catch (_) {
        return null;
    }
}

function pianoMidiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
}

function pianoPlayNote(midi, delaySec = 0, durationSec = null, velocity = 0.24) {
    const ctx = pianoGetAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + Math.max(0, delaySec);
    const dur = durationSec || (pianoState.sustain ? 2.4 : 1.15);
    const freq = pianoMidiToFreq(midi);

    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4400, freq * 5.2), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.6), now + dur);

    // Warm piano voice: triangle body + 2nd harmonic sine + gentle hammer 3rd harmonic
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    g1.gain.setValueAtTime(0.62, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.detune.setValueAtTime(2.5, now);
    g2.gain.setValueAtTime(0.24, now);
    g2.gain.exponentialRampToValueAtTime(0.01, now + dur * 0.65);

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);
    g3.gain.setValueAtTime(0.07, now);
    g3.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.32, dur * 0.35));

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(velocity, now + 0.010);
    masterGain.gain.exponentialRampToValueAtTime(velocity * 0.52, now + 0.16);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(g1); g1.connect(filter);
    osc2.connect(g2); g2.connect(filter);
    osc3.connect(g3); g3.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now); osc2.start(now); osc3.start(now);
    const stopAt = now + dur + 0.05;
    osc1.stop(stopAt); osc2.stop(stopAt); osc3.stop(stopAt);

    // Visual flash on active keyboard if rendered
    setTimeout(() => {
        pianoFlashKeyDOM(midi, Math.min(900, dur * 550));
    }, delaySec * 1000);
}

function pianoFlashKeyDOM(midi, ms = 550) {
    const els = document.querySelectorAll(`[data-piano-midi="${midi}"]`);
    els.forEach(el => {
        el.classList.add('is-sounding');
        clearTimeout(el._flashTimer);
        el._flashTimer = setTimeout(() => el.classList.remove('is-sounding'), ms);
    });
}

function pianoPlayMidis(midis, arpeggio = false) {
    if (!midis || !midis.length) return;
    const step = arpeggio ? 0.23 : 0.018;
    const vel = Math.min(0.24, 0.55 / Math.sqrt(midis.length));
    midis.forEach((m, idx) => {
        pianoPlayNote(m, idx * step, arpeggio ? 1.5 : null, vel);
    });
}

function pianoPlayCurrentExplorerChord(arpeggio = false) {
    const v = pianoBuildChordVoicing(pianoState.rootPc, pianoState.chordType, pianoState.inversion, pianoState.slashBassPc);
    let midis = [];
    if (pianoState.handMode === 'left') {
        midis = v.lhMidis;
    } else if (pianoState.handMode === 'right') {
        midis = v.rhMidis;
    } else {
        midis = [v.bassMidi, ...v.rhMidis];
    }
    pianoPlayMidis(midis, arpeggio);
}

// Parse a melody phrase into detailed playable note objects with physical location hints!
function pianoExtractPhraseNotes(phraseStr, transposeSemitones = 0) {
    if (!phraseStr) return [];
    const cleanTokens = phraseStr
        .replace(/\[\d{1,2}:\d{2}\]/g, ' ')
        .split(/[\s,–—\-\|→/]+/)
        .filter(Boolean);

    let octaveShift = 0;
    // Start melody 1 octave above middle C if comfortable (around E4..B5) or C4..B4
    const notes = [];
    for (let i = 0; i < cleanTokens.length; i++) {
        const raw = cleanTokens[i];
        const low = raw.toLowerCase();
        if (low.includes('silencio') || low.includes('solo') || low.includes('mantener')) {
            continue;
        }
        if (low.includes('grave') || low.includes('bajar') || low.includes('abajo')) {
            octaveShift = -12;
            continue;
        }
        if (low.includes('agudo') && notes.length > 0) {
            if (notes[notes.length - 1].midi < 72) {
                notes[notes.length - 1].midi += 12;
                notes[notes.length - 1].isHigh = true;
            }
            continue;
        }
        const cleaned = raw.replace(/^[\(\[]+|[\)\]]+$/g, '');
        if (!cleaned) continue;
        const parsed = pianoParseSingleNoteToken(cleaned);
        if (parsed !== null) {
            // Default comfortable right-hand register around C4..B4 (MIDI 60..71)
            let midi = 60 + pianoMod12(parsed + transposeSemitones) + octaveShift;
            if (notes.length > 0 && octaveShift === 0) {
                const prev = notes[notes.length - 1].midi;
                if (midi - prev > 7) midi -= 12;
                else if (prev - midi > 7) midi += 12;
            }
            // Keep within our 3-octave visual bed (48..83)
            while (midi < 48) midi += 12;
            while (midi > 83) midi -= 12;
            const pc = pianoMod12(midi);
            notes.push({
                midi,
                pc,
                isLow: octaveShift < 0,
                isHigh: false,
                labelEs: PIANO_NOTES[pc].es,
                labelEn: PIANO_NOTES[pc].en,
                labelDual: pianoPcName(pc, pianoState.notation)
            });
        }
    }
    return notes;
}

// Human-friendly physical finder hint on a real keyboard for a total beginner!
function pianoDescribeKeyLocation(midi) {
    const pc = pianoMod12(midi);
    const keyMap = {
        0: 'Tecla BLANCA justo a la izquierda del grupo de 2 teclas negras (Do).',
        1: 'Primera tecla NEGRA del grupo de 2 teclas negras (Do# / Reb).',
        2: 'Tecla BLANCA encerrada en el medio del grupo de 2 teclas negras (Re).',
        3: 'Segunda tecla NEGRA del grupo de 2 teclas negras (Re# / Mib).',
        4: 'Tecla BLANCA justo a la derecha del grupo de 2 teclas negras (Mi).',
        5: 'Tecla BLANCA justo a la izquierda del grupo de 3 teclas negras (Fa).',
        6: 'Primera tecla NEGRA (la de más a la izquierda) del grupo de 3 teclas negras (Fa#).',
        7: 'Tecla BLANCA entre la 1ª y la 2ª negra del grupo de 3 negras (Sol).',
        8: 'Tecla NEGRA DEL MEDIO del grupo de 3 teclas negras (Sol#).',
        9: 'Tecla BLANCA entre la 2ª y la 3ª negra del grupo de 3 negras (La).',
        10: 'Última tecla NEGRA (la de más a la derecha) del grupo de 3 teclas negras (La# / Sib).',
        11: 'Tecla BLANCA justo a la derecha del grupo de 3 teclas negras (Si).'
    };
    let zone = 'en el bloque central (cerca del punto rosa Do4)';
    if (midi < 60) zone = 'un bloque hacia la IZQUIERDA del Do central (zona grave)';
    else if (midi >= 72) zone = 'un bloque más a la DERECHA del Do central (zona aguda)';
    return `${keyMap[pc]} Ubicada ${zone}.`;
}

// Play a melody phrase written in Do-Re-Mi or C-D-E (e.g. "Sol# - La - Sol# - La - Sol#")
function pianoPlayPhraseText(phraseStr, transposeSemitones = 0, speedMult = 1.0) {
    const notes = pianoExtractPhraseNotes(phraseStr, transposeSemitones);
    if (!notes.length) {
        showToast('En esta parte solo toca la mano izquierda');
        return;
    }
    pianoStopDemoPlayback(false);
    const stepSec = 0.38 / Math.max(0.35, speedMult);
    notes.forEach((n, idx) => {
        pianoPlayNote(n.midi, idx * stepSec, Math.max(0.75, stepSec * 1.3), 0.25);
    });
}

function pianoParseSingleNoteToken(tok) {
    const clean = tok.trim().replace(/♯/g, '#').replace(/♭/g, 'b');
    const exactMap = {
        'do': 0, 'do#': 1, 'reb': 1, 're': 2, 're#': 3, 'mib': 3,
        'mi': 4, 'fa': 5, 'fa#': 6, 'solb': 6, 'sol': 7, 'sol#': 8,
        'lab': 8, 'la': 9, 'la#': 10, 'sib': 10, 'si': 11,
        'c': 0, 'c#': 1, 'db': 1, 'd': 2, 'd#': 3, 'eb': 3,
        'e': 4, 'f': 5, 'f#': 6, 'gb': 6, 'g': 7, 'g#': 8,
        'ab': 8, 'a': 9, 'a#': 10, 'bb': 10, 'b': 11
    };
    const key = clean.toLowerCase();
    return Object.prototype.hasOwnProperty.call(exactMap, key) ? exactMap[key] : null;
}

// Translate notes inside a melody string according to current notation + transpose
function pianoTranslatePhraseText(phraseStr, transposeSemitones = 0) {
    if (!phraseStr) return '';
    const mode = pianoState.notation || 'dual';
    // Replace standalone note tokens preserving separators and hints
    return phraseStr.replace(/\b(Sol#|Solb|Sol|Do#|Dob|Do|Re#|Reb|Re|Mib|Mi|Fa#|Fa|La#|Lab|La|Sib|Si|C#|Db|D#|Eb|F#|Gb|G#|Ab|A#|Bb|[CDEFGAB])(?=#|b|\b)/g, (match) => {
        // Avoid replacing Spanish prepositions/words if lowercase (regex only matches Capitalized!)
        const pc = pianoParseSingleNoteToken(match);
        if (pc === null) return match;
        const shifted = pianoMod12(pc + transposeSemitones);
        const n = PIANO_NOTES[shifted];
        if (mode === 'en') return n.en;
        if (mode === 'es') return n.es;
        return n.es; // In melody lines, Do-Re-Mi is cleanest and unambiguous
    });
}

// ===================== CIFRACLUB PARSER & TRANSPOSER =====================
function pianoIsChordLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return false;
    // Ignore section headers like [Intro] or [Estribillo] unless every bracketed item is a chord
    if (trimmed.startsWith('[') && trimmed.endsWith(']') && !pianoParseChord(trimmed.slice(1, -1))) {
        return false;
    }
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    if (!tokens.length) return false;
    let chordCount = 0;
    let neutralCount = 0;
    for (const t of tokens) {
        if (/^[\|\-\/\(\)x\d\.]+$/i.test(t)) {
            neutralCount++;
            continue;
        }
        if (pianoParseChord(t)) {
            chordCount++;
        }
    }
    const meaningful = tokens.length - neutralCount;
    if (meaningful <= 0) return false;
    return chordCount > 0 && (chordCount / meaningful) >= 0.65;
}

function pianoExtractUniqueChordsFromSong(song, semitoneShift = 0) {
    const seen = new Set();
    const list = [];

    const addToken = (tok) => {
        const p = pianoParseChord(tok);
        if (!p) return;
        const shiftedRoot = pianoMod12(p.rootPc + semitoneShift);
        const shiftedBass = p.bassPc !== null ? pianoMod12(p.bassPc + semitoneShift) : null;
        const key = `${shiftedRoot}:${p.quality}:${shiftedBass !== null ? shiftedBass : ''}`;
        if (!seen.has(key)) {
            seen.add(key);
            list.push({
                ...p,
                rootPc: shiftedRoot,
                bassPc: shiftedBass,
                key
            });
        }
    };

    if (song.chords_summary) {
        song.chords_summary.split(/[\s,\-\|→]+/).forEach(addToken);
    }
    if (Array.isArray(song.sections)) {
        song.sections.forEach(sec => {
            if (sec.left_hand) {
                sec.left_hand.split(/[\s,\-\|→]+/).forEach(addToken);
            }
        });
    }
    if (song.cifra_content) {
        const lines = song.cifra_content.split(/\r?\n/);
        for (const line of lines) {
            // Check inline [Chord]
            const bracketMatches = line.match(/\[([^\]]+)\]/g);
            if (bracketMatches) {
                bracketMatches.forEach(bm => addToken(bm.slice(1, -1)));
            }
            if (pianoIsChordLine(line)) {
                line.split(/\s+/).forEach(addToken);
            }
        }
    }
    return list;
}

function pianoRenderCifraHtml(cifraText, semitoneShift = 0) {
    if (!cifraText || !cifraText.trim()) return '';
    const lines = cifraText.split(/\r?\n/);
    const out = [];

    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) {
            out.push('<div class="piano-cifra-blank">&nbsp;</div>');
            continue;
        }
        // Section header like [Intro] or [Parte 1]
        if (trimmed.startsWith('[') && trimmed.endsWith(']') && !pianoParseChord(trimmed.slice(1, -1))) {
            out.push(`<div class="piano-cifra-section-tag">${esc(trimmed.slice(1, -1))}</div>`);
            continue;
        }

        if (pianoIsChordLine(line)) {
            // Preserve horizontal whitespace while turning chord tokens into clickable pills!
            const parts = line.split(/(\s+)/);
            const htmlLine = parts.map(part => {
                if (/^\s+$/.test(part) || !part) return part;
                const parsed = pianoParseChord(part);
                if (!parsed) return esc(part);
                const disp = pianoFormatChordSymbol(parsed, semitoneShift, pianoState.notation === 'dual' ? 'es' : pianoState.notation);
                const enRaw = pianoFormatChordSymbol(parsed, semitoneShift, 'en');
                return `<button type="button" class="piano-inline-chord" onclick="pianoInspectAndPlayChord('${esc(enRaw)}')" title="Clic para escuchar y ver dedos de ${esc(pianoFormatChordSymbol(parsed, semitoneShift, 'dual'))}">${esc(disp)}</button>`;
            }).join('');
            out.push(`<div class="piano-cifra-chord-line">${htmlLine}</div>`);
        } else {
            // Lyric / note line (also support inline [Am] brackets!)
            let escaped = esc(line);
            escaped = escaped.replace(/\[([^\]]+)\]/g, (full, inner) => {
                const parsed = pianoParseChord(inner);
                if (!parsed) return `<span class="piano-cifra-section-inline">[${inner}]</span>`;
                const disp = pianoFormatChordSymbol(parsed, semitoneShift, pianoState.notation === 'dual' ? 'es' : pianoState.notation);
                const enRaw = pianoFormatChordSymbol(parsed, semitoneShift, 'en');
                return `<button type="button" class="piano-inline-chord" onclick="pianoInspectAndPlayChord('${esc(enRaw)}')">${esc(disp)}</button>`;
            });
            out.push(`<div class="piano-cifra-lyric-line">${escaped}</div>`);
        }
    }
    return `<div class="piano-cifra-sheet" id="pianoCifraSheet">${out.join('')}</div>`;
}

// ===================== SMART AUTO-VOICE-LEADING (WHICH INVERSION TO PLAY!) =====================
function pianoComputeRecommendedInversions(chordList, hand = 'left') {
    // Given an ordered list of parsed chords (already transposed), computes the smoothest inversion
    // for each chord so the hand barely moves, plus a plain-Spanish finger transition explanation!
    const results = [];
    const byEnKey = {};
    const invLabels = ['Fundamental', '1ª Inversión', '2ª Inversión', '3ª Inversión'];

    let prevMidis = null;
    let prevTitle = '';

    for (let idx = 0; idx < chordList.length; idx++) {
        const ch = chordList[idx];
        const enSym = pianoFormatChordSymbol(ch, 0, 'en');
        const esTitle = pianoFormatChordSymbol(ch, 0, 'es');
        const baseV = pianoBuildChordVoicing(ch.rootPc, ch.quality, 0, ch.bassPc);
        const maxInv = baseV.maxInversions;

        let bestInv = 0;
        let bestMidis = hand === 'left' ? baseV.lhMidis : baseV.rhMidis;
        let bestVoicing = baseV;
        let moveTip = 'Primer acorde de referencia: tocalo en Posición Fundamental (sin invertir).';

        if (idx > 0 && prevMidis && prevMidis.length > 0) {
            let bestScore = Infinity;
            for (let inv = 0; inv < maxInv; inv++) {
                const candV = pianoBuildChordVoicing(ch.rootPc, ch.quality, inv, ch.bassPc);
                const candMidis = hand === 'left' ? candV.lhMidis : candV.rhMidis;
                // Measure total finger travel + reward shared keys that stay completely still
                const len = Math.min(prevMidis.length, candMidis.length);
                let dist = 0;
                for (let k = 0; k < len; k++) {
                    dist += Math.abs(candMidis[k] - prevMidis[k]);
                }
                const prevCenter = prevMidis.reduce((a, b) => a + b, 0) / prevMidis.length;
                const candCenter = candMidis.reduce((a, b) => a + b, 0) / candMidis.length;
                dist += Math.abs(candCenter - prevCenter) * 1.2;
                const sharedCount = candMidis.filter(m => prevMidis.includes(m)).length;
                const score = dist - (sharedCount * 2.5);
                if (score < bestScore) {
                    bestScore = score;
                    bestInv = inv;
                    bestMidis = candMidis;
                    bestVoicing = candV;
                }
            }

            const sharedMidis = bestMidis.filter(m => prevMidis.includes(m));
            const movedTargetMidis = bestMidis.filter(m => !prevMidis.includes(m));
            const movedFromMidis = prevMidis.filter(m => !bestMidis.includes(m));

            if (prevMidis.length === bestMidis.length && sharedMidis.length === bestMidis.length) {
                moveTip = `Mismas teclas exactas que ${prevTitle}: no movés ningún dedo.`;
            } else if (sharedMidis.length > 0) {
                const keptNames = sharedMidis.map(m => PIANO_NOTES[pianoMod12(m)].es).join(' y ');
                const pairs = movedTargetMidis.map((tm, pIdx) => {
                    const fm = movedFromMidis[pIdx];
                    return fm !== undefined
                        ? `${PIANO_NOTES[pianoMod12(fm)].es} → ${PIANO_NOTES[pianoMod12(tm)].es}`
                        : PIANO_NOTES[pianoMod12(tm)].es;
                }).join(', ');
                moveTip = ` viniendo de ${prevTitle}: dejás quietos ${keptNames} en el mismo lugar y solo movés ${pairs}.`;
            } else {
                const targetNames = bestMidis.map(m => PIANO_NOTES[pianoMod12(m)].es).join(' - ');
                moveTip = ` viniendo de ${prevTitle}: desplazás la mano apenas al lado (${targetNames}) sin dar un salto largo.`;
            }
        }

        const item = {
            chord: ch,
            enSym,
            esTitle,
            recommendedInv: bestInv,
            recommendedLabel: invLabels[bestInv] || `Inv. ${bestInv}`,
            voicing: bestVoicing,
            midis: bestMidis,
            moveTip
        };
        results.push(item);
        if (!byEnKey[enSym]) {
            byEnKey[enSym] = item;
        }
        prevMidis = bestMidis;
        prevTitle = esTitle;
    }

    return { list: results, byEnKey };
}

// ===================== MINI SVG KEYBOARD FOR SONG CHORD CARDS (CIFRACLUB STYLE) =====================
function pianoRenderMiniChordDiagramSVG(parsedChord, hand = 'left', inversion = 0) {
    const v = pianoBuildChordVoicing(parsedChord.rootPc, parsedChord.quality, inversion, parsedChord.bassPc);
    let activeMidis = [];
    let fingerMap = {};

    if (hand === 'left') {
        activeMidis = v.lhMidis;
        v.lhMidis.forEach((m, i) => { fingerMap[m] = String(v.lhFingers[i]); });
    } else {
        activeMidis = v.rhMidis;
        v.rhMidis.forEach((m, i) => { fingerMap[m] = String(v.rhFingers[i]); });
    }

    // Determine dynamic octave window (14 white keys = 2 octaves, starting at C of lowest active note)
    const minM = Math.min(...activeMidis);
    const maxM = Math.max(...activeMidis);
    const startOctaveC = Math.floor(minM / 12) * 12;
    const spanSemis = maxM - startOctaveC;
    const numOctaves = spanSemis >= 12 ? 2 : 1;
    const endMidi = startOctaveC + (numOctaves * 12) - 1;

    const whiteW = numOctaves === 1 ? 24 : 15.5;
    const whiteH = 74;
    const blackW = whiteW * 0.64;
    const blackH = 45;

    const whites = [];
    const blacks = [];
    let wIdx = 0;

    for (let m = startOctaveC; m <= endMidi; m++) {
        const pc = pianoMod12(m);
        const info = PIANO_NOTES[pc];
        if (!info.black) {
            whites.push({ midi: m, pc, x: wIdx * whiteW });
            wIdx++;
        } else {
            blacks.push({ midi: m, pc, x: (wIdx * whiteW) - (blackW / 2) });
        }
    }

    const totalW = wIdx * whiteW;
    const activeSet = new Set(activeMidis);

    const whiteRects = whites.map(w => {
        const active = activeSet.has(w.midi);
        const f = fingerMap[w.midi] || '';
        return `
            <rect x="${w.x + 0.6}" y="0.6" width="${whiteW - 1.2}" height="${whiteH - 1.2}" rx="3.5"
                  class="piano-mini-white ${active ? 'active' : ''}" />
            ${active && f ? `
                <circle cx="${w.x + whiteW / 2}" cy="${whiteH - 13}" r="7.2" class="piano-mini-finger-bg" />
                <text x="${w.x + whiteW / 2}" y="${whiteH - 9.8}" text-anchor="middle" class="piano-mini-finger-txt">${f}</text>
            ` : ''}
        `;
    }).join('');

    const blackRects = blacks.map(b => {
        const active = activeSet.has(b.midi);
        const f = fingerMap[b.midi] || '';
        return `
            <rect x="${b.x}" y="0.6" width="${blackW}" height="${blackH}" rx="2.8"
                  class="piano-mini-black ${active ? 'active' : ''}" />
            ${active && f ? `
                <circle cx="${b.x + blackW / 2}" cy="${blackH - 10}" r="6.3" class="piano-mini-finger-bg is-black" />
                <text x="${b.x + blackW / 2}" y="${blackH - 7}" text-anchor="middle" class="piano-mini-finger-txt is-black">${f}</text>
            ` : ''}
        `;
    }).join('');

    const noteNamesList = activeMidis.map(m => PIANO_NOTES[pianoMod12(m)][pianoState.notation === 'en' ? 'en' : 'es']).join(' · ');
    const fingerSummary = activeMidis.map(m => fingerMap[m]).join(' - ');

    return {
        svg: `<svg viewBox="0 0 ${totalW} ${whiteH}" class="piano-mini-svg" aria-label="Diagrama de acorde">${whiteRects}${blackRects}</svg>`,
        noteNamesList,
        fingerSummary,
        midis: activeMidis
    };
}

// ===================== INTERACTIVE 3-OCTAVE FULL KEYBOARD (C3..B5) =====================
function pianoRenderFullKeyboardHTML(highlightMap = {}) {
    // highlightMap: { [midi]: { hand: 'left'|'right', finger: 1..5, isRoot: bool } }
    // 3 octaves: C3 (48) to B5 (83) -> 21 white keys!
    const startMidi = 48;
    const endMidi = 83;
    const totalWhites = 21;
    const whitePct = 100 / totalWhites;
    const blackPct = whitePct * 0.64;

    let wCount = 0;
    const whiteHtml = [];
    const blackHtml = [];

    for (let m = startMidi; m <= endMidi; m++) {
        const pc = pianoMod12(m);
        const oct = Math.floor(m / 12) - 1;
        const nInfo = PIANO_NOTES[pc];
        const hl = highlightMap[m];
        const hlClass = hl ? ` is-chord-key is-${hl.hand}${hl.isRoot ? ' is-root' : ''}` : '';
        const idModeActive = pianoState.identifyMode && pianoState.identifyMidis.includes(m) ? ' is-chord-key is-right' : '';

        const labelNote = pianoState.notation === 'en'
            ? (pc === 0 ? `C${oct}` : nInfo.en)
            : (pianoState.notation === 'es'
                ? (pc === 0 ? `Do${oct}` : nInfo.es)
                : (pc === 0 ? `Do${oct}/C${oct}` : `${nInfo.es}`));

        if (!nInfo.black) {
            const leftPct = wCount * whitePct;
            whiteHtml.push(`
                <button type="button"
                    class="piano-key-white${hlClass}${idModeActive}${m === 60 ? ' is-middle-c' : ''}"
                    style="left:${leftPct.toFixed(4)}%;width:${whitePct.toFixed(4)}%"
                    data-piano-midi="${m}"
                    onmousedown="pianoOnKeyPress(${m}, event)"
                    ontouchstart="pianoOnKeyPress(${m}, event)"
                    title="${nInfo.es} (${nInfo.en}${oct})">
                    ${m === 60 ? '<span class="piano-c4-dot" title="Do Central (C4)">●</span>' : ''}
                    ${hl && hl.finger ? `<span class="piano-finger-pill is-${hl.hand}" title="${hl.hand === 'left' ? 'Mano Izquierda' : 'Mano Derecha'}: Dedo ${hl.finger} (${PIANO_FINGER_NAMES[hl.finger]})">${hl.finger}</span>` : ''}
                    <span class="piano-key-label">${esc(labelNote)}</span>
                </button>
            `);
            wCount++;
        } else {
            const leftPct = (wCount * whitePct) - (blackPct / 2);
            const blackLabel = pianoState.notation === 'en' ? nInfo.en : nInfo.es;
            blackHtml.push(`
                <button type="button"
                    class="piano-key-black${hlClass}${idModeActive}"
                    style="left:${leftPct.toFixed(4)}%;width:${blackPct.toFixed(4)}%"
                    data-piano-midi="${m}"
                    onmousedown="pianoOnKeyPress(${m}, event)"
                    ontouchstart="pianoOnKeyPress(${m}, event)"
                    title="${nInfo.es} / ${nInfo.esFlat} (${nInfo.en}${oct})">
                    ${hl && hl.finger ? `<span class="piano-finger-pill is-${hl.hand}" title="${hl.hand === 'left' ? 'Mano Izquierda' : 'Mano Derecha'}: Dedo ${hl.finger} (${PIANO_FINGER_NAMES[hl.finger]})">${hl.finger}</span>` : ''}
                    <span class="piano-key-black-label">${esc(blackLabel)}</span>
                </button>
            `);
        }
    }

    return `
        <div class="piano-keyboard-scroll">
            <div class="piano-keyboard-bed">
                ${whiteHtml.join('')}
                ${blackHtml.join('')}
            </div>
        </div>
    `;
}

// ===================== VISUAL HAND FINGERING DIAGRAM (SEEN FROM ABOVE) =====================
function pianoRenderHandsSVG(lhMap, rhMap) {
    // lhMap: { [fingerNum 1..5]: 'La' }, rhMap: { [fingerNum 1..5]: 'Do#' }
    // Left hand from left to right: 5 (Pinky), 4 (Ring), 3 (Middle), 2 (Index), 1 (Thumb)
    // Right hand from left to right: 1 (Thumb), 2 (Index), 3 (Middle), 4 (Ring), 5 (Pinky)
    const renderHandCard = (title, handKey, order, activeMap) => {
        const fingerGeom = {
            5: { h: 48, label: 'Meñique' },
            4: { h: 64, label: 'Anular' },
            3: { h: 72, label: 'Medio' },
            2: { h: 64, label: 'Índice' },
            1: { h: 42, label: 'Pulgar' },
        };
        const pills = order.map(fNum => {
            const g = fingerGeom[fNum];
            const assignedNote = activeMap[fNum] || null;
            const isAct = Boolean(assignedNote);
            return `
                <div class="piano-hand-finger ${isAct ? 'active is-' + handKey : ''} ${fNum === 1 ? 'is-thumb' : ''}">
                    <div class="piano-finger-note-tag">${isAct ? esc(assignedNote) : '&nbsp;'}</div>
                    <div class="piano-finger-bar" style="height:${g.h}px">
                        <span class="piano-finger-num">${fNum}</span>
                    </div>
                    <div class="piano-finger-name">${g.label}</div>
                </div>
            `;
        }).join('');

        const activeSummary = order
            .filter(f => activeMap[f])
            .map(f => `<span class="piano-hand-chip is-${handKey}"><b>Dedo ${f}</b> (${fingerGeom[f].label}) → ${esc(activeMap[f])}</span>`)
            .join('');

        return `
            <div class="piano-hand-box">
                <div class="piano-hand-box-head">
                    <span>${title}</span>
                    <span class="piano-hand-order-hint">${handKey === 'left' ? 'Meñique (5) → Pulgar (1)' : 'Pulgar (1) → Meñique (5)'}</span>
                </div>
                <div class="piano-hand-visual">
                    ${pills}
                </div>
                <div class="piano-hand-palm">${handKey === 'left' ? '🤚 Palma Izquierda' : '✋ Palma Derecha'}</div>
                <div class="piano-hand-chips">
                    ${activeSummary || '<span style="font-size:0.76rem;color:var(--text-muted)">Sin notas asignadas en este modo</span>'}
                </div>
            </div>
        `;
    };

    return `
        <div class="piano-hands-grid">
            ${renderHandCard('🤚 Mano Izquierda (Acompañamiento / Bajo)', 'left', [5, 4, 3, 2, 1], lhMap)}
            ${renderHandCard('✋ Mano Derecha (Acorde / Melodía)', 'right', [1, 2, 3, 4, 5], rhMap)}
        </div>
    `;
}

// ===================== MAIN ENTRYPOINT IN PERSONAL VIEW =====================
async function renderPersonalPiano(container) {
    if (!pianoState.kbListenerBound) {
        pianoBindComputerKeyboard();
        pianoState.kbListenerBound = true;
    }

    const [songs, progressions] = await Promise.all([
        api(eel.get_piano_songs),
        api(eel.get_piano_progressions)
    ]);
    pianoState.songs = Array.isArray(songs) ? songs : [];
    pianoState.progressions = Array.isArray(progressions) ? progressions : [];

    if (!pianoState.selectedSongId && pianoState.songs.length > 0) {
        pianoState.selectedSongId = pianoState.songs[0].id;
    } else if (pianoState.selectedSongId && !pianoState.songs.some(s => s.id === pianoState.selectedSongId)) {
        pianoState.selectedSongId = pianoState.songs.length > 0 ? pianoState.songs[0].id : null;
    }

    pianoPaintWorkspace(container);
}

function pianoPaintWorkspace(container = null) {
    const el = container || document.getElementById('personalContent');
    if (!el) return;

    const sub = pianoState.subTab || 'songbook';
    const notMode = pianoState.notation || 'dual';

    let bodyHtml = '';
    if (sub === 'songbook') {
        bodyHtml = pianoRenderSongbookTab();
    } else if (sub === 'chords') {
        bodyHtml = pianoRenderChordExplorerTab();
    } else {
        bodyHtml = pianoRenderGuideTranslatorTab();
    }

    el.innerHTML = `
        <div class="piano-toolbar-top">
            <div class="piano-mode-pills">
                <button type="button" class="piano-mode-pill ${sub === 'songbook' ? 'active' : ''}" onclick="switchPianoSubTab('songbook')">
                    🎸 Cancionero (${pianoState.songs.length})
                </button>
                <button type="button" class="piano-mode-pill ${sub === 'chords' ? 'active' : ''}" onclick="switchPianoSubTab('chords')">
                    🎹 Diccionario de Acordes y Dedos
                </button>
                <button type="button" class="piano-mode-pill ${sub === 'guide' ? 'active' : ''}" onclick="switchPianoSubTab('guide')">
                    🧭 Traductor & Mapa del Teclado
                </button>
            </div>
            <div class="piano-notation-switcher" title="Elegí cómo querés leer las notas y acordes en toda la herramienta">
                <button type="button" class="btn btn-ghost btn-sm" style="font-size:0.77rem;padding:4px 10px;color:var(--primary)" onclick="openPianoHelpModal('quickstart')">
                    ❓ ¿Cómo aprender desde cero?
                </button>
                <span class="piano-notation-lbl">Notación:</span>
                <button type="button" class="piano-not-btn ${notMode === 'dual' ? 'active' : ''}" onclick="setPianoNotation('dual')">Ambas (La / A)</button>
                <button type="button" class="piano-not-btn ${notMode === 'es' ? 'active' : ''}" onclick="setPianoNotation('es')">Do-Re-Mi</button>
                <button type="button" class="piano-not-btn ${notMode === 'en' ? 'active' : ''}" onclick="setPianoNotation('en')">Cifrado (C-D-E)</button>
            </div>
        </div>
        ${bodyHtml}
    `;
}

// ===================== TAB 1: SONGBOOK (ESTILO CIFRACLUB) =====================
function pianoRenderSongbookTab() {
    const filter = pianoState.songFilter || 'all';
    const q = (pianoState.songSearch || '').trim().toLowerCase();

    const filtered = pianoState.songs.filter(s => {
        if (filter === 'fav' && !s.is_favorite) return false;
        if (filter !== 'all' && filter !== 'fav' && s.status !== filter) return false;
        if (q) {
            const hay = `${s.title} ${s.artist} ${s.chords_summary} ${s.notes}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    const activeSong = pianoState.songs.find(s => s.id === pianoState.selectedSongId) || filtered[0] || null;
    if (activeSong && pianoState.selectedSongId !== activeSong.id) {
        pianoState.selectedSongId = activeSong.id;
        pianoState.liveTranspose = null;
    }

    const statusBadge = (st) => {
        if (st === 'mastered') return '<span class="piano-status-pill is-mastered">Dominada</span>';
        if (st === 'wishlist') return '<span class="piano-status-pill is-wishlist">Por sacar</span>';
        return '<span class="piano-status-pill is-learning">Aprendiendo</span>';
    };

    const sidebarHtml = `
        <aside class="piano-song-sidebar card">
            <div class="piano-sidebar-head">
                <div style="font-weight:700;font-size:0.95rem">Mis Canciones</div>
                <button type="button" class="btn btn-primary btn-sm" onclick="openPianoSongModal()">+ Canción</button>
            </div>
            <input type="text" class="form-control piano-search-input" placeholder="Buscar canción, artista o acorde..."
                   value="${esc(pianoState.songSearch)}" oninput="onPianoSongSearch(this.value)">
            <div class="piano-filter-chips">
                <button type="button" class="piano-fchip ${filter === 'all' ? 'active' : ''}" onclick="setPianoSongFilter('all')">Todas</button>
                <button type="button" class="piano-fchip ${filter === 'learning' ? 'active' : ''}" onclick="setPianoSongFilter('learning')">Aprendiendo</button>
                <button type="button" class="piano-fchip ${filter === 'wishlist' ? 'active' : ''}" onclick="setPianoSongFilter('wishlist')">Por sacar</button>
                <button type="button" class="piano-fchip ${filter === 'mastered' ? 'active' : ''}" onclick="setPianoSongFilter('mastered')">Dominadas</button>
                <button type="button" class="piano-fchip ${filter === 'fav' ? 'active' : ''}" onclick="setPianoSongFilter('fav')">⭐</button>
            </div>
            <div class="piano-song-list">
                ${filtered.length ? filtered.map(s => {
                    const isSel = activeSong && activeSong.id === s.id;
                    const parsedKey = pianoParseChord(s.musical_key || 'C');
                    const keyLabel = parsedKey ? pianoFormatChordSymbol(parsedKey, s.transpose_semitones || 0, pianoState.notation === 'en' ? 'en' : 'es') : (s.musical_key || 'C');
                    return `
                        <div class="piano-song-item ${isSel ? 'active' : ''}" onclick="selectPianoSong(${s.id})">
                            <div class="piano-song-item-top">
                                <span class="piano-song-item-title">${s.is_favorite ? '⭐ ' : ''}${esc(s.title)}</span>
                                ${statusBadge(s.status)}
                            </div>
                            <div class="piano-song-item-sub">${esc(s.artist || 'Sin artista')}</div>
                            <div class="piano-song-item-meta">
                                <span>🎵 Tono: <b>${esc(keyLabel)}</b></span>
                                <span>⏱ ${esc(s.time_signature || '4/4')} · ${s.bpm || 90} BPM</span>
                            </div>
                        </div>
                    `;
                }).join('') : `
                    <div class="empty-state" style="padding:24px 10px">
                        <div style="font-size:1.6rem;margin-bottom:6px">🎹</div>
                        <div style="font-size:0.84rem;color:var(--text-muted)">No hay canciones en este filtro.</div>
                    </div>
                `}
            </div>
        </aside>
    `;

    if (!activeSong) {
        return `
            <div class="piano-songbook-layout">
                ${sidebarHtml}
                <div class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 24px;text-align:center">
                    <div style="font-size:2.6rem;margin-bottom:10px">🎼</div>
                    <h3 style="margin-bottom:6px">Guardá tu primera canción</h3>
                    <p style="color:var(--text-muted);font-size:0.9rem;max-width:440px;margin-bottom:18px">
                        Podés pegar acordes y letra directo desde CifraClub o dividir el tema por partes (Mano Derecha + Mano Izquierda) con diagramas automáticos de dedos.
                    </p>
                    <button type="button" class="btn btn-primary" onclick="openPianoSongModal()">+ Agregar Canción</button>
                </div>
            </div>
        `;
    }

    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (activeSong.transpose_semitones || 0);
    const keyParsed = pianoParseChord(activeSong.musical_key || 'C');
    const currentKeyDisp = keyParsed
        ? pianoFormatChordSymbol(keyParsed, semitones, 'dual')
        : esc(activeSong.musical_key || 'C');

    const uniqueChords = pianoExtractUniqueChordsFromSong(activeSong, semitones);
    const diagHand = pianoState.diagramHand || 'left';
    const recMapObj = pianoComputeRecommendedInversions(uniqueChords, diagHand);
    const invNamesShort = ['Fundamental', '1ª Inversión', '2ª Inversión', '3ª Inversión'];

    // Mini chord cards strip (CifraClub top chord gallery!)
    const chordCardsHtml = uniqueChords.length ? `
        <div class="piano-song-chords-box">
            <div class="piano-song-chords-header">
                <div>
                    <span class="piano-section-kicker">ACORDES DE LA CANCIÓN (${uniqueChords.length})</span>
                    <span class="piano-section-subhint">
                        ${pianoState.autoVoiceLeading
                            ? '✨ La app ya eligió automáticamente la mejor inversión de cada acorde para que tu mano casi no salte'
                            : '🧱 Mostrando todos los acordes en Posición Fundamental (sin invertir)'}
                    </span>
                </div>
                <div class="piano-diag-controls">
                    <button type="button" class="piano-seg-btn is-toggle ${pianoState.autoVoiceLeading ? 'active' : ''}" onclick="togglePianoAutoVoiceLeading()" title="Elige sola qué inversión te conviene tocar en cada acorde para mover lo menos posible los dedos">
                        ${pianoState.autoVoiceLeading ? '✨ Inversión recomendada automática: ON' : '🧱 Todo en Fundamental (Click para auto-invertir)'}
                    </button>
                    <div class="piano-seg-group">
                        <button type="button" class="piano-seg-btn ${diagHand === 'left' ? 'active' : ''}" onclick="setPianoDiagramHand('left')">🤚 Mano Izq.</button>
                        <button type="button" class="piano-seg-btn ${diagHand === 'right' ? 'active' : ''}" onclick="setPianoDiagramHand('right')">✋ Mano Der.</button>
                    </div>
                </div>
            </div>
            <div class="piano-mini-chords-grid">
                ${uniqueChords.map(ch => {
                    const enSym = pianoFormatChordSymbol(ch, 0, 'en');
                    const recInfo = recMapObj.byEnKey[enSym];
                    const usedInv = (pianoState.autoVoiceLeading && recInfo) ? recInfo.recommendedInv : 0;
                    const diag = pianoRenderMiniChordDiagramSVG(ch, diagHand, usedInv);
                    const titleSym = pianoFormatChordSymbol(ch, 0, pianoState.notation);
                    const isInspected = pianoState.inspectorChordStr === enSym;
                    const posLabel = invNamesShort[usedInv] || `Inv. ${usedInv}`;
                    return `
                        <div class="piano-mini-chord-card ${isInspected ? 'is-selected' : ''}" onclick="pianoInspectAndPlayChord('${esc(enSym)}', false, ${usedInv})">
                            <div class="piano-mini-chord-title">${esc(titleSym)}</div>
                            <div class="piano-mini-chord-type">
                                ${usedInv > 0 ? `<span class="piano-rec-inv-tag">⭐ ${esc(posLabel)}</span>` : esc(posLabel)}
                            </div>
                            ${diag.svg}
                            <div class="piano-mini-chord-notes">${esc(diag.noteNamesList)}</div>
                            <div class="piano-mini-chord-fingers">
                                Dedos ${diagHand === 'left' ? 'MI' : 'MD'}: <b>${diag.fingerSummary}</b>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    // Interactive Sticky/Collapsible Inspector Keyboard for the clicked chord in the song!
    const inspParsed = pianoParseChord(pianoState.inspectorChordStr) || uniqueChords[0] || pianoParseChord('A');
    const inspEn = inspParsed ? pianoFormatChordSymbol(inspParsed, 0, 'en') : '';
    const inspectorHtml = inspParsed ? pianoRenderSongChordInspector(inspParsed, recMapObj.byEnKey[inspEn] || null) : '';

    // Structured Sections (Mano Derecha + Mano Izquierda + Cómo se juntan)
    const sections = Array.isArray(activeSong.sections) ? activeSong.sections : [];
    const sectionsHtml = sections.length ? `
        <div class="piano-parts-section">
            <div class="piano-section-kicker" style="margin-bottom:10px">GUÍA POR PARTES (MANO DERECHA + MANO IZQUIERDA)</div>
            <div class="piano-parts-grid">
                ${sections.map((sec, idx) => {
                    const translatedRH = pianoTranslatePhraseText(sec.right_hand || '', semitones);
                    const lhChords = (sec.left_hand || '').split(/[\s,]+/).filter(Boolean);
                    const lhHtml = lhChords.map(tok => {
                        const p = pianoParseChord(tok);
                        if (!p) return `<span class="tag">${esc(tok)}</span>`;
                        const disp = pianoFormatChordSymbol(p, semitones, pianoState.notation);
                        const enRaw = pianoFormatChordSymbol(p, semitones, 'en');
                        return `<button type="button" class="piano-inline-chord is-pill" onclick="pianoInspectAndPlayChord('${esc(enRaw)}')">🔊 ${esc(disp)}</button>`;
                    }).join(' ');

                    return `
                        <div class="piano-part-card" data-part-idx="${idx}">
                            <div class="piano-part-card-head">
                                <span class="piano-part-title">${esc(sec.name || ('Parte ' + (idx + 1)))}</span>
                                <div style="display:flex;gap:6px;flex-wrap:wrap">
                                    <button type="button" class="btn btn-ghost btn-sm" style="font-size:0.75rem" onclick="pianoOpenPartInCoach(${idx})">
                                        🎯 Practicar esta parte
                                    </button>
                                    <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayHandsTogetherSection(${activeSong.id}, ${idx}, 1.0)">
                                        ▶ Escuchar ambas manos
                                    </button>
                                </div>
                            </div>
                            ${sec.right_hand ? `
                                <div class="piano-part-row">
                                    <span class="piano-part-hand-badge is-rh">✋ Mano Derecha</span>
                                    <div class="piano-part-notes">${esc(translatedRH)}</div>
                                </div>
                            ` : ''}
                            ${sec.left_hand ? `
                                <div class="piano-part-row">
                                    <span class="piano-part-hand-badge is-lh">🤚 Mano Izquierda</span>
                                    <div class="piano-part-chords">
                                        ${lhHtml}
                                    </div>
                                </div>
                            ` : ''}
                            ${sec.sync_tip ? `
                                <div class="piano-part-tip">🔗 <b>Cómo juntarlas:</b> ${esc(sec.sync_tip)}</div>
                            ` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    const cifraHtml = activeSong.cifra_content && activeSong.cifra_content.trim()
        ? `
            <div class="piano-cifra-container">
                <div class="piano-section-kicker" style="margin-bottom:8px">CIFRADO & LETRA INTERACTIVA (CLIC EN CUALQUIER ACORDE)</div>
                ${pianoRenderCifraHtml(activeSong.cifra_content, semitones)}
            </div>
        `
        : '';

    const transposeChanged = semitones !== (activeSong.transpose_semitones || 0);
    const beatsCount = parseInt((activeSong.time_signature || '4/4').split('/')[0]) || 4;
    const hasSections = sections.length > 0;
    const viewMode = hasSections ? (pianoState.songViewMode || 'coach') : 'full';
    const learnedArr = Array.isArray(activeSong.learned_sections) ? activeSong.learned_sections : [];

    const viewSwitcherHtml = hasSections ? `
        <div class="piano-viewmode-banner">
            <div class="piano-viewmode-tabs">
                <button type="button" class="piano-vm-btn ${viewMode === 'coach' ? 'active' : ''}" onclick="setPianoSongViewMode('coach')">
                    🎯 Aprender Paso a Paso (${learnedArr.length}/${sections.length} partes)
                </button>
                <button type="button" class="piano-vm-btn ${viewMode === 'full' ? 'active' : ''}" onclick="setPianoSongViewMode('full')">
                    🎼 Ver y Escuchar Canción Completa
                </button>
            </div>
            <div class="piano-fullplay-controls">
                ${pianoState.isPlayingDemo ? `
                    <span class="piano-playing-indicator">🔊 ${esc(pianoState.playingLabel || 'Reproduciendo...')}</span>
                    <button type="button" class="btn btn-primary btn-sm" onclick="pianoStopDemoPlayback()">⏹ Detener</button>
                ` : `
                    <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayFullSongComplete(${activeSong.id}, 0.65)" title="Escuchar toda la canción de principio a fin más despacio viendo las teclas iluminarse">
                        🐢 Canción Completa Lenta
                    </button>
                    <button type="button" class="btn btn-primary btn-sm" onclick="pianoPlayFullSongComplete(${activeSong.id}, 1.0)" title="Escuchar toda la canción completa con ambas manos">
                        ▶ Canción Completa
                    </button>
                `}
            </div>
        </div>
    ` : '';

    return `
        <div class="piano-songbook-layout">
            ${sidebarHtml}
            <div class="piano-song-main">
                <div class="card piano-song-header-card">
                    <div class="piano-song-title-row">
                        <div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                                <button type="button" class="piano-fav-btn" onclick="togglePianoSongFav(${activeSong.id})" title="Marcar favorita">
                                    ${activeSong.is_favorite ? '⭐' : '☆'}
                                </button>
                                <h2 class="piano-song-h2">${esc(activeSong.title)}</h2>
                                ${statusBadge(activeSong.status)}
                            </div>
                            <div class="piano-song-artist-line">
                                ${esc(activeSong.artist || 'Artista no especificado')}
                                · Compás <b>${esc(activeSong.time_signature || '4/4')}</b>
                                · <b>${activeSong.bpm || 90} BPM</b>
                                ${activeSong.practice_count ? ` · Practicada <b>${activeSong.practice_count}x</b>${activeSong.last_practiced ? ' (últ. ' + fmtDate(activeSong.last_practiced) + ')' : ''}` : ''}
                            </div>
                        </div>
                        <div class="piano-song-actions">
                            ${activeSong.youtube_url ? `
                                <a href="${esc(activeSong.youtube_url)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">▶ Tutorial YouTube</a>
                            ` : ''}
                            <button type="button" class="btn btn-secondary btn-sm" onclick="logPianoPracticeUI(${activeSong.id})" title="Registrar que practicaste esta canción hoy">✓ Practiqué hoy</button>
                            <button type="button" class="btn btn-secondary btn-sm" onclick="openPianoSongModal(${activeSong.id})">✏️ Editar</button>
                            <button type="button" class="btn btn-ghost btn-sm" style="color:#ef4444" onclick="deletePianoSongUI(${activeSong.id})" title="Eliminar canción">🗑️</button>
                        </div>
                    </div>

                    <!-- CIFRACLUB UTILITY BAR: Transpose + Metronome + Auto-scroll -->
                    <div class="piano-cifra-bar">
                        <div class="piano-cifra-tool">
                            <span class="piano-tool-lbl">Tono:</span>
                            <button type="button" class="piano-step-btn" onclick="shiftPianoSongTranspose(${activeSong.id}, -1)">- ½</button>
                            <span class="piano-tone-readout">${currentKeyDisp}${semitones !== 0 ? ` (${semitones > 0 ? '+' + semitones : semitones})` : ''}</span>
                            <button type="button" class="piano-step-btn" onclick="shiftPianoSongTranspose(${activeSong.id}, 1)">+ ½</button>
                            ${semitones !== 0 ? `<button type="button" class="btn btn-ghost btn-sm" style="padding:3px 8px;font-size:0.74rem" onclick="resetPianoSongTranspose(${activeSong.id})">Original</button>` : ''}
                            ${transposeChanged ? `<button type="button" class="btn btn-primary btn-sm" style="padding:3px 10px;font-size:0.74rem" onclick="savePianoSongTranspose(${activeSong.id}, ${semitones})">Guardar tono</button>` : ''}
                        </div>

                        <div class="piano-cifra-tool">
                            <button type="button" class="piano-tool-toggle ${pianoState.metroActive ? 'active' : ''}" onclick="togglePianoMetronome(${activeSong.bpm || 84}, ${beatsCount})">
                                ⏱ ${pianoState.metroActive ? 'Detener' : 'Metrónomo'} (${pianoState.metroActive ? pianoState.metroBpm : (activeSong.bpm || 84)} BPM · ${beatsCount}/4)
                            </button>
                            ${pianoState.metroActive ? `
                                <button type="button" class="piano-step-btn" onclick="adjustPianoMetroBpm(-6)" title="Más lento">- Lento</button>
                                <button type="button" class="piano-step-btn" onclick="adjustPianoMetroBpm(6)" title="Más rápido">+ Rápido</button>
                                <span class="piano-metro-dots" id="pianoMetroDots">
                                    ${Array.from({ length: pianoState.metroBeats }, (_, i) => `<span class="piano-metro-dot ${i === 0 ? 'is-accent' : ''}" data-beat="${i + 1}">${i + 1}</span>`).join('')}
                                </span>
                            ` : ''}
                            <button type="button" class="piano-help-pill" onclick="openPianoHelpModal('metronome')" title="Aprender a usar el metrónomo en 20 segundos">❓ ¿Cómo usarlo?</button>
                        </div>

                        <div class="piano-cifra-tool">
                            <button type="button" class="piano-tool-toggle ${pianoState.autoScrollActive ? 'active' : ''}" onclick="togglePianoAutoScroll()">
                                📜 ${pianoState.autoScrollActive ? 'Pausar scroll' : 'Auto-scroll'}
                            </button>
                            ${pianoState.autoScrollActive ? `
                                <select class="piano-mini-select" onchange="setPianoAutoScrollSpeed(this.value)">
                                    <option value="1" ${pianoState.autoScrollSpeed === 1 ? 'selected' : ''}>0.5x</option>
                                    <option value="2" ${pianoState.autoScrollSpeed === 2 ? 'selected' : ''}>1x</option>
                                    <option value="3" ${pianoState.autoScrollSpeed === 3 ? 'selected' : ''}>1.5x</option>
                                </select>
                            ` : ''}
                        </div>
                    </div>

                    ${activeSong.notes ? `
                        <div class="piano-song-notes-banner">
                            💡 <b>Dónde poner las manos / Consejos:</b> ${esc(activeSong.notes)}
                        </div>
                    ` : ''}

                    ${viewSwitcherHtml}
                </div>

                ${viewMode === 'coach' && hasSections ? `
                    ${pianoRenderStepByStepCoach(activeSong, semitones)}
                ` : `
                    ${chordCardsHtml}
                    ${inspectorHtml}
                    ${sectionsHtml}
                    ${cifraHtml}
                `}
            </div>
        </div>
    `;
}

// Detailed chord + keyboard + finger placement inspector inside Songbook!
function pianoRenderSongChordInspector(parsedChord, recInfo = null) {
    const recInv = recInfo ? recInfo.recommendedInv : 0;
    const activeInv = pianoState.manualInvOverride !== null
        ? pianoState.manualInvOverride
        : (pianoState.autoVoiceLeading ? recInv : 0);
    const v = pianoBuildChordVoicing(parsedChord.rootPc, parsedChord.quality, activeInv, parsedChord.bassPc);
    const titleDual = pianoFormatChordSymbol(parsedChord, 0, 'dual');
    const enRaw = pianoFormatChordSymbol(parsedChord, 0, 'en');

    const highlightMap = {};
    const lhFingerMap = {};
    const rhFingerMap = {};

    if (pianoState.diagramHand === 'left') {
        v.lhMidis.forEach((m, idx) => {
            const f = v.lhFingers[idx];
            highlightMap[m] = { hand: 'left', finger: f, isRoot: pianoMod12(m) === v.rootPc };
            lhFingerMap[f] = pianoPcName(pianoMod12(m), pianoState.notation === 'en' ? 'en' : 'es');
        });
    } else {
        highlightMap[v.bassMidi] = { hand: 'left', finger: 5, isRoot: true };
        lhFingerMap[5] = pianoPcName(pianoMod12(v.bassMidi), pianoState.notation === 'en' ? 'en' : 'es');
        v.rhMidis.forEach((m, idx) => {
            const f = v.rhFingers[idx];
            highlightMap[m] = { hand: 'right', finger: f, isRoot: pianoMod12(m) === v.rootPc };
            rhFingerMap[f] = pianoPcName(pianoMod12(m), pianoState.notation === 'en' ? 'en' : 'es');
        });
    }

    const invNames = ['Fundamental', '1ª Inversión', '2ª Inversión', '3ª Inversión'];

    return `
        <div class="card piano-inspector-card" id="pianoSongInspector">
            <div class="piano-inspector-head">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                    <span class="piano-inspector-badge">🎹 Acorde seleccionado: <b>${esc(titleDual)}</b></span>
                    <span style="font-size:0.8rem;color:var(--text-muted)">${esc(v.typeObj.desc)}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <button type="button" class="btn btn-primary btn-sm" onclick="pianoInspectAndPlayChord('${esc(enRaw)}', false, ${v.inversion})">🔊 Acorde</button>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="pianoInspectAndPlayChord('${esc(enRaw)}', true, ${v.inversion})">🎶 Arpegiar</button>
                    <button type="button" class="btn btn-ghost btn-sm" onclick="togglePianoInspectorOpen()">
                        ${pianoState.inspectorOpen ? 'Ocultar teclado ▲' : 'Ver teclado y dedos ▼'}
                    </button>
                </div>
            </div>
            ${pianoState.inspectorOpen ? `
                <div class="piano-inv-strip">
                    <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600">¿Qué posición tocar?:</span>
                    ${Array.from({ length: v.maxInversions }, (_, idx) => `
                        <button type="button" class="piano-inv-pill ${v.inversion === idx ? 'active' : ''}"
                                onclick="setPianoInspectorInversion(${idx}, '${esc(enRaw)}')">
                            ${idx === recInv ? '⭐ ' : ''}${invNames[idx] || ('Inv. ' + idx)}${idx === recInv ? ' (Recomendada)' : ''}
                        </button>
                    `).join('')}
                    <button type="button" class="piano-help-pill" onclick="openPianoHelpModal('inversion')">❓ ¿Por qué esta?</button>
                </div>
                ${recInfo ? `
                    <div style="font-size:0.81rem;background:var(--bg);padding:8px 12px;border-radius:9px;border-left:3px solid #10B981;margin-bottom:8px">
                        🎯 <b>Por qué te conviene ${esc(recInfo.recommendedLabel)}:</b> ${esc(recInfo.moveTip)}
                    </div>
                ` : ''}
                ${pianoRenderFullKeyboardHTML(highlightMap)}
                ${pianoRenderHandsSVG(lhFingerMap, rhFingerMap)}
            ` : ''}
        </div>
    `;
}

// ===================== TAB 2: FULL CHORD EXPLORER & FINGER POSITIONING =====================
function pianoRenderChordExplorerTab() {
    const v = pianoBuildChordVoicing(pianoState.rootPc, pianoState.chordType, pianoState.inversion, pianoState.slashBassPc);
    const highlightMap = {};
    const lhFingerMap = {};
    const rhFingerMap = {};

    if (!pianoState.identifyMode) {
        if (pianoState.handMode === 'left' || pianoState.handMode === 'both') {
            if (pianoState.handMode === 'both') {
                highlightMap[v.bassMidi] = { hand: 'left', finger: 5, isRoot: true };
                lhFingerMap[5] = pianoPcName(pianoMod12(v.bassMidi), pianoState.notation === 'en' ? 'en' : 'es');
            } else {
                v.lhMidis.forEach((m, i) => {
                    const f = v.lhFingers[i];
                    highlightMap[m] = { hand: 'left', finger: f, isRoot: pianoMod12(m) === v.rootPc };
                    lhFingerMap[f] = pianoPcName(pianoMod12(m), pianoState.notation === 'en' ? 'en' : 'es');
                });
            }
        }
        if (pianoState.handMode === 'right' || pianoState.handMode === 'both') {
            v.rhMidis.forEach((m, i) => {
                const f = v.rhFingers[i];
                highlightMap[m] = { hand: 'right', finger: f, isRoot: pianoMod12(m) === v.rootPc };
                rhFingerMap[f] = pianoPcName(pianoMod12(m), pianoState.notation === 'en' ? 'en' : 'es');
            });
        }
    }

    const parsedCurrent = {
        rootPc: pianoState.rootPc,
        preferFlat: false,
        quality: pianoState.chordType,
        typeObj: v.typeObj,
        bassPc: pianoState.slashBassPc,
        bassFlat: false
    };
    const chordTitleDual = pianoFormatChordSymbol(parsedCurrent, 0, 'dual');
    const chordNotesNames = v.rhMidis.map(m => pianoPcName(pianoMod12(m), pianoState.notation)).join('  —  ');
    const invNames = ['Fundamental (Raíz abajo)', '1ª Inversión', '2ª Inversión', '3ª Inversión'];

    let identifiedBanner = '';
    if (pianoState.identifyMode) {
        const match = pianoIdentifyChordFromMidis(pianoState.identifyMidis);
        const pressedList = [...pianoState.identifyMidis].sort((a, b) => a - b)
            .map(m => pianoPcName(pianoMod12(m), 'dual')).join(' + ');
        identifiedBanner = `
            <div class="piano-identify-banner">
                <div>
                    <div style="font-size:0.78rem;text-transform:uppercase;font-weight:700;color:var(--primary)">🔍 Modo Identificador de Teclas Activo</div>
                    <div style="font-size:0.95rem;margin-top:3px">
                        ${pianoState.identifyMidis.length === 0
                            ? 'Tocá 2, 3 o 4 teclas en el piano de abajo (por ejemplo, copiando un tutorial de YouTube) y te digo qué acorde es.'
                            : `Teclas marcadas: <b>${esc(pressedList)}</b> → ${match
                                ? `<span class="piano-id-result">✨ Es <b>${esc(pianoFormatChordSymbol({ rootPc: match.rootPc, preferFlat: false, quality: match.quality, typeObj: match.typeObj, bassPc: match.bassPc, bassFlat: false }, 0, 'dual'))}</b> (${esc(match.typeObj.label)}${match.isInversion ? ' invertido' : ''})</span>`
                                : '<span style="color:var(--text-muted)">Seguí agregando o cambiando teclas para formar un acorde conocido...</span>'}`
                        }
                    </div>
                </div>
                <div style="display:flex;gap:6px">
                    <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayMidis(pianoState.identifyMidis, false)">🔊 Sonar</button>
                    <button type="button" class="btn btn-ghost btn-sm" onclick="clearPianoIdentifyMidis()">Limpiar</button>
                    <button type="button" class="btn btn-primary btn-sm" onclick="togglePianoIdentifyMode()">Salir de identificar</button>
                </div>
            </div>
        `;
    }

    return `
        <div class="card" style="margin-bottom:16px">
            <div class="piano-explorer-top">
                <div>
                    <div class="piano-section-kicker">1. ELEGÍ LA NOTA RAÍZ</div>
                    <div class="piano-root-grid">
                        ${PIANO_NOTES.map(n => `
                            <button type="button"
                                class="piano-root-btn ${n.black ? 'is-black-note' : ''} ${!pianoState.identifyMode && pianoState.rootPc === n.pc ? 'active' : ''}"
                                onclick="selectPianoExplorerRoot(${n.pc})">
                                <span class="piano-root-es">${n.es}</span>
                                <span class="piano-root-en">${n.en}${n.black ? ' / ' + n.enFlat : ''}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div>
                    <div class="piano-section-kicker">2. TIPO DE ACORDE</div>
                    <div class="piano-quality-grid">
                        ${PIANO_CHORD_TYPES.map(ct => `
                            <button type="button"
                                class="piano-qual-btn ${!pianoState.identifyMode && pianoState.chordType === ct.id ? 'active' : ''}"
                                onclick="selectPianoExplorerQuality('${ct.id}')">
                                ${esc(ct.label)}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="piano-explorer-controls-row">
                <div class="piano-seg-group">
                    <span class="piano-tool-lbl" style="padding-left:6px">Manos:</span>
                    <button type="button" class="piano-seg-btn ${pianoState.handMode === 'both' ? 'active' : ''}" onclick="setPianoExplorerHand('both')">🙌 Ambas (Bajo MI + Acorde MD)</button>
                    <button type="button" class="piano-seg-btn ${pianoState.handMode === 'right' ? 'active' : ''}" onclick="setPianoExplorerHand('right')">✋ Solo Derecha</button>
                    <button type="button" class="piano-seg-btn ${pianoState.handMode === 'left' ? 'active' : ''}" onclick="setPianoExplorerHand('left')">🤚 Solo Izquierda</button>
                </div>

                <div class="piano-seg-group">
                    <span class="piano-tool-lbl" style="padding-left:6px">Inversión:</span>
                    ${Array.from({ length: v.maxInversions }, (_, idx) => `
                        <button type="button" class="piano-seg-btn ${v.inversion === idx ? 'active' : ''}" onclick="selectPianoExplorerInversion(${idx})">
                            ${invNames[idx] || ('Inv. ' + idx)}
                        </button>
                    `).join('')}
                </div>
                <button type="button" class="piano-help-pill" onclick="openPianoHelpModal('inversion')">❓ ¿Qué es inversión?</button>

                <div style="display:flex;align-items:center;gap:8px;margin-left:auto;flex-wrap:wrap">
                    <label style="font-size:0.78rem;color:var(--text-muted);display:flex;align-items:center;gap:5px">
                        Bajo / Slash:
                        <select class="piano-mini-select" onchange="selectPianoSlashBass(this.value)">
                            <option value="" ${pianoState.slashBassPc === null ? 'selected' : ''}>Normal (Raíz)</option>
                            ${PIANO_NOTES.map(n => `<option value="${n.pc}" ${pianoState.slashBassPc === n.pc ? 'selected' : ''}>/${n.es} (/${n.en})</option>`).join('')}
                        </select>
                    </label>
                    <button type="button" class="piano-seg-btn is-toggle ${pianoState.sustain ? 'active' : ''}" onclick="togglePianoSustain()">
                        🦶 Pedal Sustain: ${pianoState.sustain ? 'ON' : 'OFF'}
                    </button>
                    <button type="button" class="piano-seg-btn is-toggle ${pianoState.identifyMode ? 'active' : ''}" onclick="togglePianoIdentifyMode()">
                        🔍 ¿Qué acorde es?
                    </button>
                </div>
            </div>

            ${identifiedBanner}

            ${!pianoState.identifyMode ? `
                <div class="piano-chord-hero">
                    <div>
                        <div class="piano-chord-hero-name">${esc(chordTitleDual)}</div>
                        <div class="piano-chord-hero-notes">Teclas: <b>${esc(chordNotesNames)}</b></div>
                        <div class="piano-chord-hero-desc">${esc(v.typeObj.desc)}</div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                        <button type="button" class="btn btn-primary" onclick="pianoPlayCurrentExplorerChord(false)">🔊 Escuchar Acorde</button>
                        <button type="button" class="btn btn-secondary" onclick="pianoPlayCurrentExplorerChord(true)">🎶 Arpegiar (1 por 1)</button>
                    </div>
                </div>
            ` : ''}

            ${pianoRenderFullKeyboardHTML(highlightMap)}
            <div style="font-size:0.75rem;color:var(--text-muted);margin:6px 0 14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
                <span>● El punto rosa marca el <b>Do Central (Do4 / C4)</b> para ubicarte en tu piano físico.</span>
                <span>⌨️ También podés tocar con el teclado de tu PC: teclas <b>A S D F G H J K L</b> (blancas) y <b>W E T Y U O P</b> (negras).</span>
            </div>

            ${!pianoState.identifyMode ? pianoRenderHandsSVG(lhFingerMap, rhFingerMap) : ''}
        </div>

        <!-- Saved Progressions Bar -->
        <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap">
                <div>
                    <div class="piano-section-kicker">PROGRESIONES GUARDADAS PARA PRACTICAR CAMBIOS DE DEDOS</div>
                    <div style="font-size:0.82rem;color:var(--text-muted)">Tocá cada acorde en orden o dale a "▶ Reproducir secuencia" para entrenar el oído y el salto de manos.</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="openPianoProgressionModal()">+ Guardar progresión</button>
            </div>
            <div class="piano-prog-grid">
                ${pianoState.progressions.map(pr => {
                    const tokens = (pr.chords_text || '').split(/[\s,\-\|→]+/).filter(Boolean);
                    return `
                        <div class="piano-prog-card">
                            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                                <div>
                                    <div style="font-weight:700;font-size:0.92rem">${esc(pr.name)}</div>
                                    ${pr.notes ? `<div style="font-size:0.77rem;color:var(--text-muted)">${esc(pr.notes)}</div>` : ''}
                                </div>
                                <div style="display:flex;gap:4px">
                                    <button type="button" class="btn btn-secondary btn-sm" style="padding:4px 10px" onclick="pianoPlayProgressionSequence('${esc(pr.chords_text)}')">▶ Sonar</button>
                                    <button type="button" class="btn btn-ghost btn-sm" style="padding:4px 7px;color:#ef4444" onclick="deletePianoProgressionUI(${pr.id})">×</button>
                                </div>
                            </div>
                            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
                                ${tokens.map(tok => {
                                    const p = pianoParseChord(tok);
                                    if (!p) return `<span class="tag">${esc(tok)}</span>`;
                                    const disp = pianoFormatChordSymbol(p, 0, pianoState.notation);
                                    return `<button type="button" class="piano-inline-chord is-pill" onclick="pianoLoadChordIntoExplorer(${p.rootPc}, '${p.quality}', ${p.bassPc !== null ? p.bassPc : 'null'})">${esc(disp)}</button>`;
                                }).join('<span style="color:var(--text-muted);align-self:center">→</span>')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// ===================== TAB 3: TRANSLATOR & VISUAL KEYBOARD CHEAT SHEET =====================
function pianoRenderGuideTranslatorTab() {
    const rawIn = pianoState.translatorInput || '';
    const toEs = pianoUniversalTranslateText(rawIn, 'es');
    const toEn = pianoUniversalTranslateText(rawIn, 'en');

    return `
        <div class="two-col" style="margin-bottom:18px">
            <div class="card">
                <div class="piano-section-kicker">TRADUCTOR INSTANTÁNEO CIFRADO (C-D-E) ↔ DO-RE-MI</div>
                <p style="font-size:0.83rem;color:var(--text-muted);margin:4px 0 12px">
                    Pegá notas o acordes copiados de un comentario de YouTube, CifraClub o tutorial en inglés (ej. <code>G# A G# | F#m E A</code>) y traducilos al instante sin adivinar.
                </p>
                <textarea class="form-control" rows="3" placeholder="Pegá acá notas o acordes: ej. C G Am F  o  G# - A - F# - E"
                          oninput="onPianoTranslatorInput(this.value)">${esc(rawIn)}</textarea>
                <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
                    <div class="piano-trans-box">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                            <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--primary)">En Do - Re - Mi</span>
                            <button type="button" class="btn btn-ghost btn-sm" style="padding:2px 8px;font-size:0.74rem" onclick="pianoPlayPhraseText(pianoState.translatorInput, 0)">▶ Escuchar notas</button>
                        </div>
                        <div id="pianoTransOutEs" style="font-family:monospace;font-size:0.95rem;font-weight:600;white-space:pre-wrap">${esc(toEs)}</div>
                    </div>
                    <div class="piano-trans-box">
                        <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:4px">En Cifrado Americano (CifraClub)</div>
                        <div id="pianoTransOutEn" style="font-family:monospace;font-size:0.95rem;white-space:pre-wrap">${esc(toEn)}</div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="piano-section-kicker">TABLA DE EQUIVALENCIAS RÁPIDA</div>
                <p style="font-size:0.83rem;color:var(--text-muted);margin:4px 0 10px">
                    En CifraClub y tutoriales internacionales cada letra representa una nota blanca. Tocá cualquier fila para escucharla.
                </p>
                <div class="piano-equiv-grid">
                    ${[0, 2, 4, 5, 7, 9, 11].map(pc => {
                        const n = PIANO_NOTES[pc];
                        return `
                            <button type="button" class="piano-equiv-chip" onclick="pianoPlayNote(${60 + pc})">
                                <span class="piano-equiv-en">${n.en}</span>
                                <span style="color:var(--text-muted)">=</span>
                                <span class="piano-equiv-es">${n.es}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
                <div style="margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.82rem">
                    <div class="piano-cheat-mini">
                        <b># (Sostenido)</b><br>
                        Es siempre la tecla (casi siempre negra) pegada inmediatamente a la <b>derecha</b>.<br>
                        <span style="color:var(--text-muted)">Ej: <code>Fa# (F#)</code> = negra a la derecha de Fa.</span>
                    </div>
                    <div class="piano-cheat-mini">
                        <b>b (Bemol)</b><br>
                        Es siempre la tecla pegada inmediatamente a la <b>izquierda</b>.<br>
                        <span style="color:var(--text-muted)">Ej: <code>Sib (Bb)</code> = negra a la izquierda de Si.</span>
                    </div>
                    <div class="piano-cheat-mini">
                        <b>Letra sola vs "m"</b><br>
                        <code>A</code> sola = <b>La Mayor</b>.<br>
                        <code>Am</code> con m minúscula = <b>La menor</b>.
                    </div>
                    <div class="piano-cheat-mini">
                        <b>Barra "/" (ej. D/F#)</b><br>
                        Tocar el acorde de la izquierda (<code>Re</code>) con mano derecha y la nota tras la barra (<code>Fa#</code>) en el bajo con la izquierda.
                    </div>
                </div>
            </div>
        </div>

        <div class="three-col">
            <div class="card">
                <div class="piano-section-kicker">📍 UBICARTE EN 5 SEGUNDOS</div>
                <p style="font-size:0.85rem;line-height:1.55;margin-top:6px">
                    Mirá las <b>teclas negras</b>: están agrupadas alternando bloques de <b>2 negras</b> y de <b>3 negras</b> en todo el piano.<br><br>
                    • <b>Do (C)</b> es siempre la tecla blanca justo a la <b>izquierda del grupo de 2 negras</b>.<br>
                    • <b>Fa (F)</b> es siempre la tecla blanca justo a la <b>izquierda del grupo de 3 negras</b>.
                </p>
            </div>
            <div class="card">
                <div class="piano-section-kicker">🖐️ NUMERACIÓN DE DEDOS (1 AL 5)</div>
                <p style="font-size:0.85rem;line-height:1.55;margin-top:6px">
                    En piano las dos manos son espejo desde los pulgares hacia afuera:<br><br>
                    • <b>1</b> = Pulgar · <b>2</b> = Índice · <b>3</b> = Medio · <b>4</b> = Anular · <b>5</b> = Meñique.<br>
                    • Acorde básico en <b>Derecha</b>: <code>1 - 3 - 5</code>.<br>
                    • Acorde básico en <b>Izquierda</b>: <code>5 - 3 - 1</code>.
                </p>
            </div>
            <div class="card">
                <div class="piano-section-kicker">🔄 ¿PARA QUÉ SIRVEN LAS INVERSIONES?</div>
                <p style="font-size:0.85rem;line-height:1.55;margin-top:6px">
                    Un acorde sigue siendo el mismo aunque cambies el orden de sus 3 notas (ej. <code>La-Do#-Mi</code> o <code>Do#-Mi-La</code>).<br><br>
                    Usar <b>1ª o 2ª inversión</b> te evita saltar toda la mano de punta a punta entre un acorde y el siguiente.
                </p>
            </div>
        </div>
    `;
}

function pianoUniversalTranslateText(text, targetLang = 'es') {
    if (!text) return '';
    return text.split(/(\s+|\||—|–|→|,)/).map(tok => {
        if (!tok || /^\s+$/.test(tok)) return tok;
        const singlePc = pianoParseSingleNoteToken(tok);
        if (singlePc !== null && tok[0] === tok[0].toUpperCase()) {
            return PIANO_NOTES[singlePc][targetLang];
        }
        const ch = pianoParseChord(tok);
        if (ch) {
            return pianoFormatChordSymbol(ch, 0, targetLang);
        }
        return tok;
    }).join('');
}

// ===================== INTERACTION HANDLERS =====================
function switchPianoSubTab(sub) {
    pianoState.subTab = sub;
    pianoPaintWorkspace();
}

function setPianoNotation(mode) {
    pianoState.notation = mode;
    localStorage.setItem('nicole_piano_notation', mode);
    pianoPaintWorkspace();
}

function setPianoDiagramHand(hand) {
    pianoState.diagramHand = hand;
    localStorage.setItem('nicole_piano_diag_hand', hand);
    pianoPaintWorkspace();
}

function togglePianoInspectorOpen() {
    pianoState.inspectorOpen = !pianoState.inspectorOpen;
    pianoPaintWorkspace();
}

function selectPianoSong(id) {
    pianoStopDemoPlayback(false);
    pianoState.selectedSongId = id;
    pianoState.liveTranspose = null;
    pianoState.inversion = 0;
    pianoState.coachPartIdx = 0;
    pianoState.coachStage = 1;
    pianoState.coachNoteIdx = 0;
    pianoState.coachChordIdx = 0;
    const song = pianoState.songs.find(s => s.id === id);
    if (song) {
        const chords = pianoExtractUniqueChordsFromSong(song, song.transpose_semitones || 0);
        if (chords.length > 0) {
            pianoState.inspectorChordStr = pianoFormatChordSymbol(chords[0], 0, 'en');
        }
    }
    pianoPaintWorkspace();
}

function setPianoSongFilter(f) {
    pianoState.songFilter = f;
    pianoPaintWorkspace();
}

function onPianoSongSearch(val) {
    pianoState.songSearch = val;
    pianoPaintWorkspace();
}

function shiftPianoSongTranspose(songId, delta) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song) return;
    const cur = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    let next = cur + delta;
    if (next > 6) next -= 12;
    if (next < -6) next += 12;
    pianoState.liveTranspose = next;
    pianoPaintWorkspace();
}

function resetPianoSongTranspose(songId) {
    pianoState.liveTranspose = 0;
    pianoPaintWorkspace();
}

async function savePianoSongTranspose(songId, semitones) {
    const res = await api(eel.update_piano_song_transpose, songId, semitones);
    if (res && res.ok) {
        const s = pianoState.songs.find(x => x.id === songId);
        if (s) s.transpose_semitones = res.transpose_semitones;
        pianoState.liveTranspose = null;
        showToast('Tono guardado en la canción');
        pianoPaintWorkspace();
    }
}

function togglePianoAutoVoiceLeading() {
    pianoState.autoVoiceLeading = !pianoState.autoVoiceLeading;
    pianoState.manualInvOverride = null;
    localStorage.setItem('nicole_piano_autovl', pianoState.autoVoiceLeading ? '1' : '0');
    pianoPaintWorkspace();
}

function pianoInspectAndPlayChord(chordStr, arpeggio = false, explicitInv = null) {
    const parsed = pianoParseChord(chordStr);
    if (!parsed) return;
    const prevStr = pianoState.inspectorChordStr;
    pianoState.inspectorChordStr = pianoFormatChordSymbol(parsed, 0, 'en');
    if (explicitInv !== null) {
        pianoState.manualInvOverride = explicitInv;
    } else if (prevStr !== pianoState.inspectorChordStr) {
        pianoState.manualInvOverride = null;
    }
    const activeSong = pianoState.songs.find(s => s.id === pianoState.selectedSongId);
    let useInv = pianoState.manualInvOverride !== null ? pianoState.manualInvOverride : 0;
    if (pianoState.manualInvOverride === null && pianoState.autoVoiceLeading && activeSong) {
        const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (activeSong.transpose_semitones || 0);
        const uniqueChords = pianoExtractUniqueChordsFromSong(activeSong, semitones);
        const recObj = pianoComputeRecommendedInversions(uniqueChords, pianoState.diagramHand || 'left');
        if (recObj.byEnKey[pianoState.inspectorChordStr]) {
            useInv = recObj.byEnKey[pianoState.inspectorChordStr].recommendedInv;
        }
    }
    pianoState.inversion = useInv;
    pianoState.inspectorOpen = true;
    const v = pianoBuildChordVoicing(parsed.rootPc, parsed.quality, useInv, parsed.bassPc);
    let midis = [];
    if (pianoState.diagramHand === 'left') {
        midis = v.lhMidis;
    } else {
        midis = [v.bassMidi, ...v.rhMidis];
    }
    pianoPaintWorkspace();
    pianoPlayMidis(midis, arpeggio);
}

function setPianoInspectorInversion(inv, chordStr) {
    pianoState.manualInvOverride = inv;
    pianoInspectAndPlayChord(chordStr, false, inv);
}

function pianoPlaySectionRH(songId, secIdx) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song || !Array.isArray(song.sections) || !song.sections[secIdx]) return;
    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    pianoPlayPhraseText(song.sections[secIdx].right_hand || '', semitones);
}

function pianoOnKeyPress(midi, ev) {
    if (ev && ev.type === 'touchstart') {
        ev.preventDefault();
    }
    pianoPlayNote(midi, 0, null, 0.27);
    if (pianoState.subTab === 'chords' && pianoState.identifyMode) {
        const idx = pianoState.identifyMidis.indexOf(midi);
        if (idx >= 0) pianoState.identifyMidis.splice(idx, 1);
        else pianoState.identifyMidis.push(midi);
        pianoPaintWorkspace();
        return;
    }
    // Interactive Step-by-Step Coach Stage 1: tapping the glowing key advances to the next melody note!
    if (pianoState.subTab === 'songbook' && pianoState.songViewMode === 'coach' && pianoState.coachStage === 1) {
        const song = pianoState.songs.find(s => s.id === pianoState.selectedSongId);
        if (song && Array.isArray(song.sections) && song.sections[pianoState.coachPartIdx]) {
            const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
            const rhNotes = pianoExtractPhraseNotes(song.sections[pianoState.coachPartIdx].right_hand || '', semitones);
            const target = rhNotes[pianoState.coachNoteIdx];
            if (target && pianoMod12(midi) === target.pc) {
                if (pianoState.coachNoteIdx < rhNotes.length - 1) {
                    pianoState.coachNoteIdx++;
                } else {
                    showToast('✨ ¡Muy bien! Completaste la frase de mano derecha');
                    pianoState.coachNoteIdx = 0;
                }
                pianoPaintWorkspace();
            }
        }
    }
}

function selectPianoExplorerRoot(pc) {
    pianoState.identifyMode = false;
    pianoState.rootPc = pc;
    pianoState.inversion = 0;
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function selectPianoExplorerQuality(qId) {
    pianoState.identifyMode = false;
    pianoState.chordType = qId;
    pianoState.inversion = 0;
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function selectPianoExplorerInversion(inv) {
    pianoState.identifyMode = false;
    pianoState.inversion = inv;
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function setPianoExplorerHand(h) {
    pianoState.handMode = h;
    localStorage.setItem('nicole_piano_hand', h);
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function selectPianoSlashBass(val) {
    pianoState.slashBassPc = (val === '' || val === null) ? null : parseInt(val);
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function togglePianoSustain() {
    pianoState.sustain = !pianoState.sustain;
    pianoPaintWorkspace();
}

function togglePianoIdentifyMode() {
    pianoState.identifyMode = !pianoState.identifyMode;
    pianoState.identifyMidis = [];
    pianoPaintWorkspace();
}

function clearPianoIdentifyMidis() {
    pianoState.identifyMidis = [];
    pianoPaintWorkspace();
}

function pianoLoadChordIntoExplorer(rootPc, qualityId, bassPc = null) {
    pianoState.identifyMode = false;
    pianoState.rootPc = rootPc;
    pianoState.chordType = qualityId;
    pianoState.slashBassPc = bassPc;
    pianoState.inversion = 0;
    pianoPaintWorkspace();
    pianoPlayCurrentExplorerChord(false);
}

function pianoPlayProgressionSequence(chordsText) {
    const tokens = (chordsText || '').split(/[\s,\-\|→]+/).filter(Boolean);
    const parsedList = tokens.map(pianoParseChord).filter(Boolean);
    parsedList.forEach((p, idx) => {
        const v = pianoBuildChordVoicing(p.rootPc, p.quality, 0, p.bassPc);
        const midis = [v.bassMidi, ...v.rhMidis];
        setTimeout(() => {
            if (state.view !== 'personal' || state.personalTab !== 'piano') return;
            if (pianoState.subTab === 'chords') {
                pianoState.rootPc = p.rootPc;
                pianoState.chordType = p.quality;
                pianoState.slashBassPc = p.bassPc;
                pianoState.inversion = 0;
                pianoPaintWorkspace();
            }
            pianoPlayMidis(midis, false);
        }, idx * 950);
    });
}

function onPianoTranslatorInput(val) {
    pianoState.translatorInput = val;
    const outEs = document.getElementById('pianoTransOutEs');
    const outEn = document.getElementById('pianoTransOutEn');
    if (outEs) outEs.textContent = pianoUniversalTranslateText(val, 'es');
    if (outEn) outEn.textContent = pianoUniversalTranslateText(val, 'en');
}

// ===================== METRONOME & AUTO-SCROLL =====================
function pianoPlayMetroClick(isAccent = false) {
    const ctx = pianoGetAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isAccent ? 1050 : 720, now);
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 420 : 310, now + 0.045);
    g.gain.setValueAtTime(isAccent ? 0.28 : 0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
}

function pianoRestartMetroInterval() {
    if (pianoState.metroTimer) clearInterval(pianoState.metroTimer);
    const intervalMs = Math.round(60000 / Math.max(35, Math.min(240, pianoState.metroBpm)));
    const tick = () => {
        if (state.view !== 'personal' || state.personalTab !== 'piano' || !pianoState.metroActive) {
            cleanupPianoResources();
            return;
        }
        pianoState.metroCurrentBeat = (pianoState.metroCurrentBeat % pianoState.metroBeats) + 1;
        pianoPlayMetroClick(pianoState.metroCurrentBeat === 1);
        const dotsWrap = document.getElementById('pianoMetroDots');
        if (dotsWrap) {
            dotsWrap.querySelectorAll('.piano-metro-dot').forEach(d => {
                d.classList.toggle('is-lit', parseInt(d.dataset.beat) === pianoState.metroCurrentBeat);
            });
        }
    };
    tick();
    pianoState.metroTimer = setInterval(tick, intervalMs);
}

function togglePianoMetronome(defaultBpm = 84, beats = 4) {
    if (pianoState.metroActive) {
        if (pianoState.metroTimer) clearInterval(pianoState.metroTimer);
        pianoState.metroTimer = null;
        pianoState.metroActive = false;
        pianoState.metroCurrentBeat = 0;
        pianoPaintWorkspace();
    } else {
        pianoState.metroActive = true;
        pianoState.metroBpm = defaultBpm || 84;
        pianoState.metroBeats = beats || 4;
        pianoState.metroCurrentBeat = 0;
        pianoPaintWorkspace();
        pianoRestartMetroInterval();
    }
}

function adjustPianoMetroBpm(delta) {
    pianoState.metroBpm = Math.max(40, Math.min(220, pianoState.metroBpm + delta));
    pianoPaintWorkspace();
    if (pianoState.metroActive) pianoRestartMetroInterval();
}

function togglePianoAutoScroll() {
    if (pianoState.autoScrollActive) {
        clearInterval(pianoState.autoScrollTimer);
        pianoState.autoScrollTimer = null;
        pianoState.autoScrollActive = false;
    } else {
        pianoState.autoScrollActive = true;
        pianoStartAutoScrollTimer();
    }
    pianoPaintWorkspace();
}

function setPianoAutoScrollSpeed(val) {
    pianoState.autoScrollSpeed = parseInt(val) || 1;
    if (pianoState.autoScrollActive) pianoStartAutoScrollTimer();
}

function pianoStartAutoScrollTimer() {
    if (pianoState.autoScrollTimer) clearInterval(pianoState.autoScrollTimer);
    const delayMap = { 1: 75, 2: 45, 3: 26 };
    pianoState.autoScrollTimer = setInterval(() => {
        if (state.view !== 'personal' || state.personalTab !== 'piano' || !pianoState.autoScrollActive) {
            clearInterval(pianoState.autoScrollTimer);
            pianoState.autoScrollTimer = null;
            return;
        }
        window.scrollBy(0, 1);
    }, delayMap[pianoState.autoScrollSpeed] || 50);
}

// ===================== COMPUTER KEYBOARD BINDING =====================
function pianoBindComputerKeyboard() {
    document.addEventListener('keydown', (e) => {
        if (state.view !== 'personal' || state.personalTab !== 'piano') return;
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
        const midi = PIANO_KB_SHORTCUTS[e.key.toLowerCase()];
        if (midi) {
            pianoPlayNote(midi, 0, null, 0.25);
        }
    });
}

// ===================== SONG CRUD MODALS & ACTIONS =====================
async function togglePianoSongFav(songId) {
    const res = await api(eel.toggle_favorite_piano_song, songId);
    if (res && res.ok) {
        const content = document.getElementById('personalContent');
        await renderPersonalPiano(content);
    }
}

async function logPianoPracticeUI(songId) {
    const res = await api(eel.log_piano_song_practice, songId);
    if (res && res.ok) {
        showToast('🎹 ¡Sesión de práctica registrada!');
        const content = document.getElementById('personalContent');
        await renderPersonalPiano(content);
    }
}

async function deletePianoSongUI(songId) {
    if (!confirm('¿Eliminar esta canción de tu cancionero?')) return;
    const res = await api(eel.delete_piano_song, songId);
    if (res && res.ok) {
        if (pianoState.selectedSongId === songId) pianoState.selectedSongId = null;
        showToast('Canción eliminada');
        const content = document.getElementById('personalContent');
        await renderPersonalPiano(content);
    }
}

let __editingSongSections = [];

function openPianoSongModal(songId = null) {
    const song = songId ? pianoState.songs.find(s => s.id === songId) : null;
    __editingSongSections = (song && Array.isArray(song.sections) && song.sections.length)
        ? song.sections.map(s => ({ ...s }))
        : [];

    const html = `
        <div class="form-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div class="form-group">
                <label>Título de la canción *</label>
                <input type="text" id="pSongTitle" class="form-control" placeholder="Ej. In The Pool / Merry-Go-Round of Life" value="${esc(song ? song.title : '')}">
            </div>
            <div class="form-group">
                <label>Artista / Anime / Obra</label>
                <input type="text" id="pSongArtist" class="form-control" placeholder="Ej. Kensuke Ushio" value="${esc(song ? song.artist : '')}">
            </div>
            <div class="form-group">
                <label>Tono principal (ej. A, Am, C, Fa#m)</label>
                <input type="text" id="pSongKey" class="form-control" placeholder="Ej. A o Am" value="${esc(song ? song.musical_key : 'C')}">
            </div>
            <div class="form-group" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <div>
                    <label>Compás</label>
                    <select id="pSongTimeSig" class="form-control">
                        ${['4/4', '3/4', '6/8', '2/4'].map(ts => `<option value="${ts}" ${(song && song.time_signature === ts) ? 'selected' : ''}>${ts}${ts === '3/4' ? ' (Vals)' : ''}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label>BPM</label>
                    <input type="number" id="pSongBpm" class="form-control" min="35" max="240" value="${song ? (song.bpm || 90) : 90}">
                </div>
            </div>
            <div class="form-group">
                <label>Estado</label>
                <select id="pSongStatus" class="form-control">
                    <option value="learning" ${(!song || song.status === 'learning') ? 'selected' : ''}>🎹 Aprendiendo ahora</option>
                    <option value="wishlist" ${(song && song.status === 'wishlist') ? 'selected' : ''}>📌 Por sacar / Lista de deseos</option>
                    <option value="mastered" ${(song && song.status === 'mastered') ? 'selected' : ''}>✨ Dominada</option>
                </select>
            </div>
            <div class="form-group">
                <label>Link a Tutorial YouTube (opcional)</label>
                <input type="url" id="pSongYoutube" class="form-control" placeholder="https://www.youtube.com/watch?v=..." value="${esc(song ? song.youtube_url : '')}">
            </div>
        </div>

        <div class="form-group" style="margin-top:10px">
            <label>Acordes principales (separados por coma, ej: <code>A, F#m, E</code> o <code>Lam, Fa, Do, Sol</code>)</label>
            <input type="text" id="pSongChords" class="form-control" placeholder="También se detectan solos si pegás letra de CifraClub abajo" value="${esc(song ? song.chords_summary : '')}">
        </div>

        <div class="form-group" style="margin-top:10px">
            <label>Letra + Acordes estilo CifraClub (podés copiar y pegar directo desde CifraClub)</label>
            <textarea id="pSongCifra" class="form-control" rows="6" style="font-family:monospace;font-size:0.84rem"
                placeholder="Ejemplo:\n[Intro]\nA                 F#m\n  Letra o notas de la línea...\n             E\n  Siguiente frase...">${esc(song ? song.cifra_content : '')}</textarea>
        </div>

        <div style="margin-top:12px;border-top:1px solid var(--border-light);padding-top:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <label style="margin:0;font-weight:700;font-size:0.84rem">Partes paso a paso (Mano Derecha + Mano Izquierda opcional)</label>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addPianoModalSectionRow()">+ Agregar Parte</button>
            </div>
            <div id="pSongSectionsWrap" style="display:flex;flex-direction:column;gap:8px"></div>
        </div>

        <div class="form-group" style="margin-top:12px">
            <label>Notas / Dónde ubicar las manos / Pedal</label>
            <textarea id="pSongNotes" class="form-control" rows="2" placeholder="Ej. Empezar una octava arriba del Do central, tocar suave con pedal...">${esc(song ? song.notes : '')}</textarea>
        </div>
    `;

    openModal(song ? '✏️ Editar Canción de Piano' : '🎹 Nueva Canción para Piano', html);
    const modalEl = document.getElementById('modal');
    if (modalEl) modalEl.style.maxWidth = '780px';
    renderPianoModalSections();

    const saveBtn = document.getElementById('modalSave');
    saveBtn.textContent = song ? 'Guardar Cambios' : 'Guardar Canción';
    saveBtn.onclick = async () => {
        syncPianoModalSectionsFromDOM();
        const title = document.getElementById('pSongTitle').value.trim();
        if (!title) {
            showToast('Escribí el título de la canción');
            return;
        }
        saveBtn.disabled = true;
        saveBtn.textContent = 'Guardando...';
        try {
            const payload = {
                id: song ? song.id : null,
                title,
                artist: document.getElementById('pSongArtist').value.trim(),
                musical_key: document.getElementById('pSongKey').value.trim() || 'C',
                transpose_semitones: song ? (song.transpose_semitones || 0) : 0,
                time_signature: document.getElementById('pSongTimeSig').value,
                bpm: parseInt(document.getElementById('pSongBpm').value) || 90,
                status: document.getElementById('pSongStatus').value,
                youtube_url: document.getElementById('pSongYoutube').value.trim(),
                chords_summary: document.getElementById('pSongChords').value.trim(),
                cifra_content: document.getElementById('pSongCifra').value,
                sections: __editingSongSections,
                notes: document.getElementById('pSongNotes').value.trim(),
                is_favorite: song ? song.is_favorite : 0,
            };
            const res = await api(eel.save_piano_song, payload);
            if (res && res.ok) {
                pianoState.selectedSongId = res.id;
                pianoState.liveTranspose = null;
                closeModal();
                if (modalEl) modalEl.style.maxWidth = '';
                showToast('Canción guardada en tu repertorio');
                const content = document.getElementById('personalContent');
                await renderPersonalPiano(content);
            } else {
                showToast('Error: ' + ((res && res.error) || 'No se pudo guardar'));
            }
        } finally {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Guardar';
        }
    };
}

function syncPianoModalSectionsFromDOM() {
    const wrap = document.getElementById('pSongSectionsWrap');
    if (!wrap) return;
    const rows = wrap.querySelectorAll('.piano-modal-sec-row');
    __editingSongSections = Array.from(rows).map((r, idx) => {
        const prev = __editingSongSections[idx] || {};
        const item = {
            name: r.querySelector('.p-sec-name').value.trim(),
            right_hand: r.querySelector('.p-sec-rh').value.trim(),
            left_hand: r.querySelector('.p-sec-lh').value.trim(),
            sync_tip: r.querySelector('.p-sec-tip').value.trim(),
        };
        if (Array.isArray(prev.beats) && prev.right_hand === item.right_hand && prev.left_hand === item.left_hand) {
            item.beats = prev.beats;
        }
        return item;
    });
}

function renderPianoModalSections() {
    const wrap = document.getElementById('pSongSectionsWrap');
    if (!wrap) return;
    if (!__editingSongSections.length) {
        wrap.innerHTML = `<div style="font-size:0.79rem;color:var(--text-muted);padding:6px 0">Sin partes estructuradas (podés usar solo el cifrado arriba, o agregar partes tipo "Parte 1: Mano Derecha / Mano Izquierda").</div>`;
        return;
    }
    wrap.innerHTML = __editingSongSections.map((s, idx) => `
        <div class="piano-modal-sec-row" style="background:var(--bg);padding:10px 12px;border-radius:12px;border:1px solid var(--border)">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px">
                <input type="text" class="form-control p-sec-name" style="font-weight:600;max-width:220px" placeholder="Nombre (ej. Parte 1 / Intro)" value="${esc(s.name || '')}">
                <button type="button" class="btn btn-ghost btn-sm" style="color:#ef4444" onclick="removePianoModalSectionRow(${idx})">Quitar</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px">
                <input type="text" class="form-control p-sec-rh" placeholder="✋ Mano Derecha (ej. Sol# - La - Sol#)" value="${esc(s.right_hand || '')}">
                <input type="text" class="form-control p-sec-lh" placeholder="🤚 Acordes Mano Izq. (ej. A, F#m)" value="${esc(s.left_hand || '')}">
            </div>
            <div>
                <input type="text" class="form-control p-sec-tip" placeholder="🔗 Cómo juntarlas (ej. Primer Sol# cae con La mayor)" value="${esc(s.sync_tip || '')}">
            </div>
        </div>
    `).join('');
}

function addPianoModalSectionRow() {
    syncPianoModalSectionsFromDOM();
    __editingSongSections.push({
        name: `Parte ${__editingSongSections.length + 1}`,
        right_hand: '',
        left_hand: '',
        sync_tip: ''
    });
    renderPianoModalSections();
}

function removePianoModalSectionRow(idx) {
    syncPianoModalSectionsFromDOM();
    __editingSongSections.splice(idx, 1);
    renderPianoModalSections();
}

function openPianoProgressionModal() {
    const html = `
        <div class="form-group">
            <label>Nombre de la progresión *</label>
            <input type="text" id="pProgName" class="form-control" placeholder="Ej. Estribillo Anime / Mi secuencia favorita">
        </div>
        <div class="form-group" style="margin-top:10px">
            <label>Secuencia de acordes * (en cifrado o Do-Re-Mi)</label>
            <input type="text" id="pProgChords" class="form-control" placeholder="Ej. Am - F - C - G  o  La - Fa#m - Mi">
        </div>
        <div class="form-group" style="margin-top:10px">
            <label>Nota breve (opcional)</label>
            <input type="text" id="pProgNotes" class="form-control" placeholder="Ej. Ritmo lento 4 tiempos por acorde">
        </div>
    `;
    openModal('🎹 Guardar Progresión de Acordes', html);
    const saveBtn = document.getElementById('modalSave');
    saveBtn.textContent = 'Guardar Progresión';
    saveBtn.onclick = async () => {
        const name = document.getElementById('pProgName').value.trim();
        const chords_text = document.getElementById('pProgChords').value.trim();
        const notes = document.getElementById('pProgNotes').value.trim();
        if (!name || !chords_text) {
            showToast('Completá el nombre y los acordes');
            return;
        }
        const res = await api(eel.save_piano_progression, { name, chords_text, notes });
        if (res && res.ok) {
            closeModal();
            showToast('Progresión guardada');
            const content = document.getElementById('personalContent');
            await renderPersonalPiano(content);
        }
    };
}

async function deletePianoProgressionUI(id) {
    if (!confirm('¿Eliminar esta progresión guardada?')) return;
    await api(eel.delete_piano_progression, id);
    const content = document.getElementById('personalContent');
    await renderPersonalPiano(content);
}

// ===================== INTERACTIVE STEP-BY-STEP COACH & FULL SONG PLAYER =====================
function pianoBuildSectionTimeline(sec, semitones = 0, song = null) {
    // Compute recommended voice-leading inversions across the song so Stage 3 & Full Play use smooth chords!
    let recByEn = {};
    if (pianoState.autoVoiceLeading && song) {
        const uniq = pianoExtractUniqueChordsFromSong(song, semitones);
        recByEn = pianoComputeRecommendedInversions(uniq, 'left').byEnKey;
    }

    const resolveChordVoicing = (parsedLh) => {
        const shiftedRoot = pianoMod12(parsedLh.rootPc + semitones);
        const shiftedBass = parsedLh.bassPc !== null ? pianoMod12(parsedLh.bassPc + semitones) : null;
        const shiftedEn = pianoFormatChordSymbol(parsedLh, semitones, 'en');
        const inv = (pianoState.autoVoiceLeading && recByEn[shiftedEn]) ? recByEn[shiftedEn].recommendedInv : 0;
        return pianoBuildChordVoicing(shiftedRoot, parsedLh.quality, inv, shiftedBass);
    };

    if (Array.isArray(sec.beats) && sec.beats.length > 0) {
        return sec.beats.map((b, idx) => {
            const rhNotes = pianoExtractPhraseNotes(b.rh || '', semitones);
            const rhDisp = pianoTranslatePhraseText(b.rh || '—', semitones);
            let lhMidis = [];
            let lhDisp = b.lh || '—';
            const parsedLh = pianoParseChord(b.lh || '');
            if (parsedLh) {
                const v = resolveChordVoicing(parsedLh);
                lhMidis = v.lhMidis;
                lhDisp = pianoFormatChordSymbol(parsedLh, semitones, pianoState.notation);
            }
            return {
                idx,
                beatLabel: b.beat || String(idx + 1),
                rhDisplay: rhDisp,
                lhDisplay: lhDisp,
                rhMidis: rhNotes.map(n => n.midi),
                lhMidis,
                together: Boolean(b.together || (rhNotes.length > 0 && lhMidis.length > 0))
            };
        });
    }

    // Automatic smart timeline generator for any custom song!
    const rhNotes = pianoExtractPhraseNotes(sec.right_hand || '', semitones);
    const lhChords = (sec.left_hand || '').split(/[\s,]+/).map(pianoParseChord).filter(Boolean);
    const totalSteps = Math.max(rhNotes.length, lhChords.length, 1);
    const steps = [];
    for (let i = 0; i < totalSteps; i++) {
        const rn = rhNotes[i] || null;
        let chordToTrigger = null;
        if (lhChords.length > 0) {
            const triggerPositions = lhChords.map((_, cIdx) => Math.floor((cIdx * totalSteps) / lhChords.length));
            const matchIdx = triggerPositions.indexOf(i);
            if (matchIdx >= 0) chordToTrigger = lhChords[matchIdx];
        }
        let lhMidis = [];
        let lhDisp = i === 0 ? '—' : '·';
        if (chordToTrigger) {
            const v = resolveChordVoicing(chordToTrigger);
            lhMidis = v.lhMidis;
            lhDisp = pianoFormatChordSymbol(chordToTrigger, semitones, pianoState.notation);
        }
        steps.push({
            idx: i,
            beatLabel: String((i % 3) + 1),
            rhDisplay: rn ? rn.labelEs : '—',
            lhDisplay: lhDisp,
            rhMidis: rn ? [rn.midi] : [],
            lhMidis,
            together: Boolean(rn && lhMidis.length > 0)
        });
    }
    return steps;
}

function pianoRenderStepByStepCoach(song, semitones = 0) {
    const sections = Array.isArray(song.sections) ? song.sections : [];
    if (!sections.length) return '';

    if (pianoState.coachPartIdx >= sections.length) pianoState.coachPartIdx = 0;
    const pIdx = pianoState.coachPartIdx;
    const sec = sections[pIdx];
    if (pianoState.coachStage > 3) pianoState.coachStage = 3;
    const stage = pianoState.coachStage || 1;
    const learnedArr = Array.isArray(song.learned_sections) ? song.learned_sections : [];
    const isLearned = learnedArr.includes(pIdx);
    const pct = Math.round((learnedArr.length / sections.length) * 100);

    const rhNotes = pianoExtractPhraseNotes(sec.right_hand || '', semitones);
    if (pianoState.coachNoteIdx >= rhNotes.length) pianoState.coachNoteIdx = 0;

    const lhChordTokens = (sec.left_hand || '').split(/[\s,]+/).filter(Boolean);
    const lhChords = lhChordTokens.map(pianoParseChord).filter(Boolean);
    if (pianoState.coachChordIdx >= Math.max(1, lhChords.length)) pianoState.coachChordIdx = 0;

    const highlightMap = {};
    const lhFingerMap = {};
    let stageBodyHtml = '';

    if (stage === 1) {
        // STAGE 1: Right Hand Note-by-Note Spotlight
        const curNote = rhNotes[pianoState.coachNoteIdx] || null;
        if (curNote) {
            highlightMap[curNote.midi] = { hand: 'right', finger: null, isRoot: true };
        }
        stageBodyHtml = `
            <div class="piano-coach-stage-box">
                <div class="piano-coach-stage-head">
                    <div>
                        <span class="piano-coach-badge is-rh">ESCALÓN 1 DE 3 · MANO DERECHA</span>
                        <h3 style="margin:4px 0 2px;font-size:1.08rem">Aprendé la melodía tecla por tecla</h3>
                        <p style="font-size:0.83rem;color:var(--text-muted)">
                            Tocá cada nota en tu piano mirando la tecla rosa iluminada abajo. Si hacés clic en esa tecla en pantalla (o en "Siguiente nota"), avanza sola.
                        </p>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayCoachStage1Demo(${song.id}, ${pIdx}, 0.55)">🐢 Escuchar Lento</button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="pianoPlayCoachStage1Demo(${song.id}, ${pIdx}, 1.0)">▶ Escuchar Frase</button>
                    </div>
                </div>

                ${rhNotes.length > 0 ? `
                    <div class="piano-step-pills-row">
                        ${rhNotes.map((n, nIdx) => `
                            <button type="button"
                                class="piano-note-step-pill ${nIdx === pianoState.coachNoteIdx ? 'active' : (nIdx < pianoState.coachNoteIdx ? 'done' : '')}"
                                onclick="setPianoCoachNoteIdx(${nIdx}, ${n.midi})">
                                <span class="piano-step-num">${nIdx + 1}</span>
                                <span>${esc(n.labelDual)}${n.isHigh ? ' ↑' : (n.isLow ? ' ↓' : '')}</span>
                            </button>
                        `).join('<span class="piano-step-arrow">→</span>')}
                    </div>

                    ${curNote ? `
                        <div class="piano-finder-callout">
                            <div>
                                <div style="font-size:0.78rem;font-weight:800;color:var(--primary);text-transform:uppercase">
                                    👆 Nota actual (${pianoState.coachNoteIdx + 1} de ${rhNotes.length}): ${esc(curNote.labelEs)} (${esc(curNote.labelEn)})
                                </div>
                                <div style="font-size:0.88rem;margin-top:2px">📍 <b>Dónde encontrarla:</b> ${esc(pianoDescribeKeyLocation(curNote.midi))}</div>
                            </div>
                            <div style="display:flex;gap:6px;align-items:center">
                                <button type="button" class="btn btn-secondary btn-sm" onclick="stepPianoCoachNote(-1, ${rhNotes.length})" ${pianoState.coachNoteIdx === 0 ? 'disabled' : ''}>◀ Anterior</button>
                                <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayNote(${curNote.midi}, 0, 1.1, 0.28)">🔊 Oír nota</button>
                                <button type="button" class="btn btn-primary btn-sm" onclick="stepPianoCoachNote(1, ${rhNotes.length})">
                                    ${pianoState.coachNoteIdx < rhNotes.length - 1 ? 'Siguiente nota ▶' : 'Pasar a Acordes (Mano Izq.) →'}
                                </button>
                            </div>
                        </div>
                    ` : ''}
                ` : `
                    <div class="piano-finder-callout">
                        En esta parte la mano derecha descansa: ¡solo tocan los acordes de la mano izquierda! Pasá directo al Escalón 2.
                    </div>
                `}

                ${pianoRenderFullKeyboardHTML(highlightMap)}
            </div>
        `;
    } else if (stage === 2) {
        // STAGE 2: Full Left-Hand Chords + Auto-Recommended Inversion & Transition Tip!
        const allSongChords = pianoExtractUniqueChordsFromSong(song, semitones);
        const shiftedPartChords = lhChords.map(ch => ({
            ...ch,
            rootPc: pianoMod12(ch.rootPc + semitones),
            bassPc: ch.bassPc !== null ? pianoMod12(ch.bassPc + semitones) : null
        }));
        // Compute voice-leading across the part (anchored to the song's first chord so Part 2/3 also connect smoothly!)
        const anchorPlusPart = allSongChords.length > 0 && shiftedPartChords.length > 0 &&
            (allSongChords[0].rootPc !== shiftedPartChords[0].rootPc || allSongChords[0].quality !== shiftedPartChords[0].quality)
            ? [allSongChords[0], ...shiftedPartChords]
            : shiftedPartChords;
        const solvedList = pianoComputeRecommendedInversions(anchorPlusPart, 'left').list;
        const partRecList = anchorPlusPart.length > shiftedPartChords.length ? solvedList.slice(1) : solvedList;

        const activeChord = lhChords[pianoState.coachChordIdx] || null;
        const activeRec = partRecList[pianoState.coachChordIdx] || null;
        const recInv = activeRec ? activeRec.recommendedInv : 0;
        const usedInv = pianoState.manualInvOverride !== null
            ? pianoState.manualInvOverride
            : (pianoState.autoVoiceLeading ? recInv : 0);

        let chordTitle = '';
        let v = null;
        if (activeChord) {
            const shiftedRoot = pianoMod12(activeChord.rootPc + semitones);
            const shiftedBass = activeChord.bassPc !== null ? pianoMod12(activeChord.bassPc + semitones) : null;
            v = pianoBuildChordVoicing(shiftedRoot, activeChord.quality, usedInv, shiftedBass);
            chordTitle = pianoFormatChordSymbol(activeChord, semitones, 'dual');
            v.lhMidis.forEach((m, idx) => {
                const f = v.lhFingers[idx];
                highlightMap[m] = { hand: 'left', finger: f, isRoot: pianoMod12(m) === v.rootPc };
                lhFingerMap[f] = pianoPcName(pianoMod12(m), 'es');
            });
        }
        const invNames = ['Fundamental', '1ª Inversión', '2ª Inversión', '3ª Inversión'];
        stageBodyHtml = `
            <div class="piano-coach-stage-box">
                <div class="piano-coach-stage-head">
                    <div>
                        <span class="piano-coach-badge is-lh">ESCALÓN 2 DE 3 · ACORDES DE MANO IZQUIERDA</span>
                        <h3 style="margin:4px 0 2px;font-size:1.08rem">La app ya te marca con ⭐ qué inversión tocar para no saltar la mano</h3>
                        <p style="font-size:0.83rem;color:var(--text-muted)">
                            No tenés que adivinar: dejá seleccionada la opción con <b>⭐ Recomendada</b> y apoyá los dedos que dicen las teclas verdes.
                        </p>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button type="button" class="piano-seg-btn is-toggle ${pianoState.autoVoiceLeading ? 'active' : ''}" onclick="togglePianoAutoVoiceLeading()">
                            ${pianoState.autoVoiceLeading ? '✨ Auto-Inversión Cómoda: ON' : '🧱 Modo Todo Fundamental'}
                        </button>
                        <button type="button" class="piano-help-pill" onclick="openPianoHelpModal('inversion')">❓ ¿Por qué?</button>
                    </div>
                </div>

                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
                    <div class="piano-step-pills-row" style="margin:0">
                        ${lhChords.map((ch, cIdx) => {
                            const rItem = partRecList[cIdx];
                            const cInv = (pianoState.autoVoiceLeading && rItem) ? rItem.recommendedInv : 0;
                            const vo = pianoBuildChordVoicing(pianoMod12(ch.rootPc + semitones), ch.quality, cInv, ch.bassPc !== null ? pianoMod12(ch.bassPc + semitones) : null);
                            return `
                                <button type="button" class="piano-note-step-pill is-lh ${cIdx === pianoState.coachChordIdx ? 'active' : ''}"
                                        onclick="setPianoCoachChordIdx(${cIdx}, [${vo.lhMidis.join(',')}])">
                                    <span class="piano-step-num">${cIdx + 1}</span>
                                    <span><b>${esc(pianoFormatChordSymbol(ch, semitones, 'dual'))}</b> <small style="opacity:0.8">(${invNames[cInv]})</small></span>
                                </button>
                            `;
                        }).join('<span class="piano-step-arrow">→</span>')}
                    </div>

                    ${v ? `
                        <div class="piano-seg-group">
                            ${Array.from({ length: v.maxInversions }, (_, idx) => `
                                <button type="button" class="piano-seg-btn ${v.inversion === idx ? 'active' : ''}"
                                        onclick="setPianoCoachChordInversion(${idx})">
                                    ${idx === recInv ? '⭐ ' : ''}${invNames[idx] || ('Inv. ' + idx)}
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>

                ${v ? `
                    <div class="piano-finder-callout is-lh">
                        <div>
                            <div style="font-size:0.85rem;font-weight:800;color:#10B981">
                                🤚 ${esc(chordTitle)} en ${esc(invNames[v.inversion])} ${v.inversion === recInv ? '⭐ (Posición recomendada)' : ''}
                                — Teclas: ${v.lhMidis.map(m => pianoPcName(pianoMod12(m), 'es')).join(' + ')}
                            </div>
                            <div style="font-size:0.82rem;margin-top:3px">
                                Dedos Mano Izquierda: <b>${v.lhFingers.join(' - ')}</b>
                                ${activeRec ? ` · 🎯 <b>Movimiento:</b> ${esc(activeRec.moveTip)}` : ''}
                            </div>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                            <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayMidis([${v.lhMidis.join(',')}], true)">🎶 Arpegiar</button>
                            <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayMidis([${v.lhMidis.join(',')}], false)">🔊 Sonar Acorde</button>
                            <button type="button" class="btn btn-primary btn-sm" onclick="setPianoCoachStage(3)">Pasar a Juntar Manos ▶</button>
                        </div>
                    </div>
                ` : ''}

                ${pianoRenderFullKeyboardHTML(highlightMap)}
                ${pianoRenderHandsSVG(lhFingerMap, {})}
            </div>
        `;
    } else {
        // STAGE 3: Put Both Hands Together (Visual Beat Timeline + Dual-Hand Keyboard Playback!)
        const timeline = pianoBuildSectionTimeline(sec, semitones, song);
        if (timeline[0]) {
            timeline[0].lhMidis.forEach(m => { highlightMap[m] = { hand: 'left', finger: null, isRoot: true }; });
            timeline[0].rhMidis.forEach(m => { highlightMap[m] = { hand: 'right', finger: null, isRoot: true }; });
        }

        stageBodyHtml = `
            <div class="piano-coach-stage-box">
                <div class="piano-coach-stage-head">
                    <div>
                        <span class="piano-coach-badge is-both">ESCALÓN 3 DE 3 · JUNTAR LAS DOS MANOS</span>
                        <h3 style="margin:4px 0 2px;font-size:1.08rem">Coordiná melodía (derecha) y acordes completos (izquierda)</h3>
                        <p style="font-size:0.83rem;color:var(--text-muted)">
                            Cada columna es un pulso. Donde dice <b>⚡ JUNTAS</b>, caen al mismo tiempo la nota de la derecha y el acorde completo de la izquierda. Donde la izquierda tiene <b>·</b>, mantenés el acorde sonando mientras la derecha avanza.
                        </p>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="pianoPlayHandsTogetherSection(${song.id}, ${pIdx}, 0.58)">
                            🐢 Reproducir Lento
                        </button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="pianoPlayHandsTogetherSection(${song.id}, ${pIdx}, 1.0)">
                            ▶ Escuchar Manos Juntas
                        </button>
                    </div>
                </div>

                <div class="piano-beat-timeline">
                    ${timeline.map((st, bIdx) => `
                        <div class="piano-beat-col ${st.together ? 'is-together' : ''}" data-beat-idx="${bIdx}"
                             onclick="pianoPreviewSingleBeat(${song.id}, ${pIdx}, ${bIdx})" title="Clic para escuchar este instante">
                            <div class="piano-beat-top">
                                <span>Pulso ${esc(st.beatLabel)}</span>
                                ${st.together ? '<span class="piano-together-tag">⚡ JUNTAS</span>' : ''}
                            </div>
                            <div class="piano-beat-hand is-rh">
                                <span class="piano-bh-lbl">✋ Der:</span>
                                <b>${esc(st.rhDisplay)}</b>
                            </div>
                            <div class="piano-beat-hand is-lh">
                                <span class="piano-bh-lbl">🤚 Izq:</span>
                                <b>${esc(st.lhDisplay)}</b>
                            </div>
                        </div>
                    `).join('')}
                </div>

                ${sec.sync_tip ? `
                    <div class="piano-part-tip" style="margin:10px 0 12px;background:var(--bg);padding:10px 14px;border-radius:10px;border:1px solid var(--border)">
                        💡 <b>Consejo para esta parte:</b> ${esc(sec.sync_tip)}
                    </div>
                ` : ''}

                ${pianoRenderFullKeyboardHTML(highlightMap)}
            </div>
        `;
    }

    return `
        <div class="card piano-coach-card">
            <div class="piano-coach-progress-top">
                <div>
                    <div class="piano-section-kicker">TU PROGRESO EN ESTA CANCIÓN (${learnedArr.length} DE ${sections.length} PARTES DOMINADAS · ${pct}%)</div>
                    <div class="piano-progress-track">
                        <div class="piano-progress-fill" style="width:${pct}%"></div>
                    </div>
                </div>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <button type="button" class="btn ${isLearned ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="togglePianoPartLearnedUI(${song.id}, ${pIdx})">
                        ${isLearned ? '✓ Parte aprendida (Clic para desmarcar)' : '☆ Marcar esta parte como aprendida'}
                    </button>
                    ${pIdx < sections.length - 1 ? `
                        <button type="button" class="btn btn-ghost btn-sm" onclick="selectPianoCoachPart(${pIdx + 1})">Siguiente Parte →</button>
                    ` : ''}
                </div>
            </div>

            <!-- Selector of Song Parts -->
            <div class="piano-parts-tabs">
                ${sections.map((s, idx) => {
                    const done = learnedArr.includes(idx);
                    return `
                        <button type="button" class="piano-part-tab ${idx === pIdx ? 'active' : ''} ${done ? 'is-done' : ''}"
                                onclick="selectPianoCoachPart(${idx})">
                            ${done ? '✓ ' : ''}${esc(s.name || ('Parte ' + (idx + 1)))}
                        </button>
                    `;
                }).join('')}
            </div>

            <!-- 3 Real Learning Stages (No shortcuts!) -->
            <div class="piano-stages-nav">
                <button type="button" class="piano-stage-tab ${stage === 1 ? 'active' : ''}" onclick="setPianoCoachStage(1)">
                    <span class="piano-st-num">1</span>
                    <div>
                        <div class="piano-st-title">✋ Mano Derecha</div>
                        <div class="piano-st-sub">Melodía nota por nota</div>
                    </div>
                </button>
                <button type="button" class="piano-stage-tab ${stage === 2 ? 'active' : ''}" onclick="setPianoCoachStage(2)">
                    <span class="piano-st-num">2</span>
                    <div>
                        <div class="piano-st-title">🤚 Mano Izquierda</div>
                        <div class="piano-st-sub">Acordes completos + dedos</div>
                    </div>
                </button>
                <button type="button" class="piano-stage-tab ${stage === 3 ? 'active' : ''}" onclick="setPianoCoachStage(3)">
                    <span class="piano-st-num">3</span>
                    <div>
                        <div class="piano-st-title">🙌 Juntar las Dos Manos</div>
                        <div class="piano-st-sub">Melodía + Acordes reales</div>
                    </div>
                </button>
            </div>

            ${stageBodyHtml}
        </div>
    `;
}

function setPianoSongViewMode(mode) {
    pianoStopDemoPlayback(false);
    pianoState.songViewMode = mode;
    pianoPaintWorkspace();
}

function pianoOpenPartInCoach(partIdx) {
    pianoStopDemoPlayback(false);
    pianoState.songViewMode = 'coach';
    pianoState.coachPartIdx = partIdx;
    pianoState.coachStage = 1;
    pianoState.coachNoteIdx = 0;
    pianoState.coachChordIdx = 0;
    pianoPaintWorkspace();
}

function selectPianoCoachPart(partIdx) {
    pianoStopDemoPlayback(false);
    pianoState.coachPartIdx = partIdx;
    pianoState.coachNoteIdx = 0;
    pianoState.coachChordIdx = 0;
    pianoPaintWorkspace();
}

function setPianoCoachStage(stageNum) {
    pianoStopDemoPlayback(false);
    pianoState.coachStage = stageNum;
    pianoState.coachNoteIdx = 0;
    pianoState.coachChordIdx = 0;
    pianoPaintWorkspace();
}

function setPianoCoachNoteIdx(idx, midi) {
    pianoState.coachNoteIdx = idx;
    pianoPaintWorkspace();
    if (midi) pianoPlayNote(midi, 0, 1.0, 0.27);
}

function stepPianoCoachNote(delta, total) {
    const next = pianoState.coachNoteIdx + delta;
    if (next < 0) return;
    if (next >= total) {
        pianoState.coachStage = 2;
        pianoState.coachNoteIdx = 0;
        showToast('🎹 ¡Pasamos al Escalón 2: Acordes de Mano Izquierda!');
        pianoPaintWorkspace();
        return;
    }
    pianoState.coachNoteIdx = next;
    pianoPaintWorkspace();
    const song = pianoState.songs.find(s => s.id === pianoState.selectedSongId);
    if (song && song.sections && song.sections[pianoState.coachPartIdx]) {
        const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
        const notes = pianoExtractPhraseNotes(song.sections[pianoState.coachPartIdx].right_hand || '', semitones);
        if (notes[next]) pianoPlayNote(notes[next].midi, 0, 1.0, 0.27);
    }
}

function setPianoCoachChordIdx(idx, midisToPlay) {
    pianoState.coachChordIdx = idx;
    pianoState.manualInvOverride = null;
    pianoPaintWorkspace();
    if (Array.isArray(midisToPlay) && midisToPlay.length) {
        pianoPlayMidis(midisToPlay, false);
    }
}

function setPianoCoachChordInversion(inv) {
    pianoState.manualInvOverride = inv;
    pianoState.inversion = inv;
    pianoPaintWorkspace();
    const song = pianoState.songs.find(s => s.id === pianoState.selectedSongId);
    if (!song || !song.sections || !song.sections[pianoState.coachPartIdx]) return;
    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    const lhChords = (song.sections[pianoState.coachPartIdx].left_hand || '').split(/[\s,]+/).map(pianoParseChord).filter(Boolean);
    const ch = lhChords[pianoState.coachChordIdx];
    if (ch) {
        const v = pianoBuildChordVoicing(pianoMod12(ch.rootPc + semitones), ch.quality, inv, ch.bassPc !== null ? pianoMod12(ch.bassPc + semitones) : null);
        pianoPlayMidis(v.lhMidis, false);
    }
}

async function togglePianoPartLearnedUI(songId, partIdx) {
    const res = await api(eel.toggle_piano_song_section_learned, songId, partIdx);
    if (res && res.ok) {
        const song = pianoState.songs.find(s => s.id === songId);
        if (song) song.learned_sections = res.learned_sections;
        if (res.learned_sections.includes(partIdx)) {
            showToast('🎉 ¡Parte marcada como aprendida!');
        }
        pianoPaintWorkspace();
    }
}

function pianoPlayCoachStage1Demo(songId, partIdx, speedMult = 1.0) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song || !song.sections || !song.sections[partIdx]) return;
    pianoStopDemoPlayback(false);
    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    const notes = pianoExtractPhraseNotes(song.sections[partIdx].right_hand || '', semitones);
    if (!notes.length) return;

    const stepMs = Math.round(460 / Math.max(0.35, speedMult));
    notes.forEach((n, idx) => {
        const t = setTimeout(() => {
            pianoState.coachNoteIdx = idx;
            pianoPaintWorkspace();
            pianoPlayNote(n.midi, 0, Math.max(0.85, stepMs / 850), 0.27);
        }, idx * stepMs);
        pianoState.playbackTimers.push(t);
    });
}

function pianoPreviewSingleBeat(songId, partIdx, beatIdx) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song || !song.sections || !song.sections[partIdx]) return;
    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    const timeline = pianoBuildSectionTimeline(song.sections[partIdx], semitones, song);
    const b = timeline[beatIdx];
    if (!b) return;
    b.lhMidis.forEach(m => pianoPlayNote(m, 0, 1.8, 0.20));
    b.rhMidis.forEach((m, i) => pianoPlayNote(m, i * 0.22, 1.1, 0.26));
}

function pianoPlayHandsTogetherSection(songId, partIdx, speedMult = 1.0) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song || !song.sections || !song.sections[partIdx]) return;
    pianoStopDemoPlayback(false);

    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    const timeline = pianoBuildSectionTimeline(song.sections[partIdx], semitones, song);
    if (!timeline.length) return;

    const bpm = song.bpm || 84;
    const baseBeatMs = Math.round((60000 / bpm) / Math.max(0.4, speedMult));
    pianoState.isPlayingDemo = true;
    pianoState.playingLabel = song.sections[partIdx].name || `Parte ${partIdx + 1}`;
    pianoPaintWorkspace();

    let cursorMs = 0;
    timeline.forEach((step, bIdx) => {
        const spanBeats = step.beatLabel.includes('-') ? 2 : 1;
        const durMs = baseBeatMs * spanBeats;
        const t = setTimeout(() => {
            document.querySelectorAll('.piano-beat-col').forEach(el => {
                el.classList.toggle('is-playing-beat', parseInt(el.dataset.beatIdx) === bIdx);
            });
            step.lhMidis.forEach(m => pianoPlayNote(m, 0, Math.max(1.6, (durMs * 1.6) / 1000), 0.19));
            step.rhMidis.forEach((m, subIdx) => {
                const subDelay = step.rhMidis.length > 1 ? (subIdx * (durMs / 1000) / step.rhMidis.length) : 0;
                pianoPlayNote(m, subDelay, Math.max(0.9, durMs / 950), 0.26);
            });
        }, cursorMs);
        pianoState.playbackTimers.push(t);
        cursorMs += durMs;
    });

    const endT = setTimeout(() => {
        pianoStopDemoPlayback(true);
    }, cursorMs + 400);
    pianoState.playbackTimers.push(endT);
}

function pianoPlayFullSongComplete(songId, speedMult = 1.0) {
    const song = pianoState.songs.find(s => s.id === songId);
    if (!song || !Array.isArray(song.sections) || !song.sections.length) {
        showToast('Esta canción no tiene partes cargadas para reproducir');
        return;
    }
    pianoStopDemoPlayback(false);

    const semitones = pianoState.liveTranspose !== null ? pianoState.liveTranspose : (song.transpose_semitones || 0);
    const bpm = song.bpm || 84;
    const baseBeatMs = Math.round((60000 / bpm) / Math.max(0.4, speedMult));

    pianoState.songViewMode = 'full';
    pianoState.isPlayingDemo = true;
    pianoState.playingLabel = `Iniciando ${song.title}...`;
    pianoPaintWorkspace();

    let cursorMs = 80;
    song.sections.forEach((sec, pIdx) => {
        const timeline = pianoBuildSectionTimeline(sec, semitones, song);
        const startPartT = setTimeout(() => {
            pianoState.playingLabel = `${sec.name || ('Parte ' + (pIdx + 1))} (${pIdx + 1}/${song.sections.length})`;
            const ind = document.querySelector('.piano-playing-indicator');
            if (ind) ind.textContent = '🔊 ' + pianoState.playingLabel;
            document.querySelectorAll('.piano-part-card').forEach(card => {
                const match = parseInt(card.dataset.partIdx) === pIdx;
                card.classList.toggle('is-playing-part', match);
            });
        }, cursorMs);
        pianoState.playbackTimers.push(startPartT);

        timeline.forEach((step) => {
            const spanBeats = step.beatLabel.includes('-') ? 2 : 1;
            const durMs = baseBeatMs * spanBeats;
            const stepT = setTimeout(() => {
                step.lhMidis.forEach(m => pianoPlayNote(m, 0, Math.max(1.7, (durMs * 1.7) / 1000), 0.18));
                step.rhMidis.forEach((m, subIdx) => {
                    const subDelay = step.rhMidis.length > 1 ? (subIdx * (durMs / 1000) / step.rhMidis.length) : 0;
                    pianoPlayNote(m, subDelay, Math.max(0.9, durMs / 950), 0.25);
                });
            }, cursorMs);
            pianoState.playbackTimers.push(stepT);
            cursorMs += durMs;
        });
        cursorMs += Math.round(baseBeatMs * 0.45); // Gentle musical breath between sections
    });

    const finishT = setTimeout(() => {
        pianoStopDemoPlayback(true);
    }, cursorMs + 500);
    pianoState.playbackTimers.push(finishT);
}

// ===================== BEGINNER INTERACTIVE HELP MODAL (QUICKSTART, INVERSIONS, METRONOME) =====================
function openPianoHelpModal(topic = 'quickstart') {
    const tabBtn = (id, label) => `
        <button type="button" class="btn ${topic === id ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="openPianoHelpModal('${id}')">
            ${label}
        </button>
    `;

    let contentHtml = '';
    if (topic === 'inversion') {
        contentHtml = `
            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;line-height:1.6">
                <div style="background:var(--primary-light);padding:14px 16px;border-radius:12px;border-left:4px solid var(--primary)">
                    <b>¿Qué es una inversión en 1 frase?</b><br>
                    Es tocar <b>exactamente las mismas 3 notas</b> de un acorde, pero pasando la de más abajo hacia arriba para que <b>tu mano casi no tenga que saltar</b> al cambiar de acorde.
                </div>
                <p>
                    Pensalo como una suma: <code>1 + 2 + 3</code> da lo mismo que <code>2 + 3 + 1</code>.<br>
                    Por ejemplo, el acorde de <b>La mayor (A)</b> siempre tiene las notas <b>La, Do# y Mi</b>:
                </p>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
                    <div class="piano-cheat-mini">
                        <b>Posición Fundamental</b><br>
                        <code>La - Do# - Mi</code><br>
                        <span style="font-size:0.78rem;color:var(--text-muted)">La nota que da nombre al acorde (La) está abajo de todo.</span>
                    </div>
                    <div class="piano-cheat-mini">
                        <b>1ª Inversión</b><br>
                        <code>Do# - Mi - La</code><br>
                        <span style="font-size:0.78rem;color:var(--text-muted)">Pasamos el La de abajo hacia la derecha. ¡Sigue siendo La mayor!</span>
                    </div>
                    <div class="piano-cheat-mini">
                        <b>2ª Inversión</b><br>
                        <code>Mi - La - Do#</code><br>
                        <span style="font-size:0.78rem;color:var(--text-muted)">Ahora también pasamos el Do# arriba.</span>
                    </div>
                </div>
                <div style="background:var(--bg);padding:14px 16px;border-radius:12px;border:1px solid var(--border)">
                    <b>✨ ¿Por qué te sirve un montón en <i>In The Pool</i> (de La mayor a Fa# menor)?</b><br>
                    • <b>La mayor</b> tiene: <code>La - Do# - Mi</code><br>
                    • <b>Fa# menor</b> tiene: <code>Fa# - La - Do#</code><br>
                    ¡Fijate que comparten <b>La</b> y <b>Do#</b>! Si usás inversión (<code>La - Do# - Fa#</code>), <b>dejás 2 dedos quietos en el mismo lugar y solo movés 1 dedo un pasito de Mi a Fa#</b> en vez de levantar toda la mano.
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="pianoDemoInversionComparison(false)">
                            🔊 Oír salto normal (movés los 3 dedos)
                        </button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="pianoDemoInversionComparison(true)">
                            🔊 Oír con Inversión (solo movés 1 dedo)
                        </button>
                    </div>
                </div>
                <p style="font-size:0.83rem;color:var(--text-muted)">
                    <b>Tip:</b> Podés arrancar tocando cada acorde en posición <b>Fundamental</b> y pasar a <b>1ª o 2ª Inversión</b> en cuanto quieras enlazar los acordes con el mínimo movimiento de dedos.
                </p>
            </div>
        `;
    } else if (topic === 'metronome') {
        contentHtml = `
            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;line-height:1.6">
                <div style="background:var(--primary-light);padding:14px 16px;border-radius:12px;border-left:4px solid var(--primary)">
                    <b>¿Qué es el metrónomo?</b><br>
                    Es simplemente un relojito que hace <b>"TUC - tic - tic"</b> a velocidad constante para ayudarte a no acelerar en las partes fáciles ni frenarte en las difíciles.
                </div>
                <div class="piano-cheat-mini">
                    <b>🛑 Regla de Oro #1: NUNCA lo prendas mientras buscás las teclas</b><br>
                    Cuando recién estás memorizando la melodía o los acordes (Escalones 1 y 2), <b>dejá el metrónomo APAGADO</b>. Prendelo recién cuando tus manos ya sepan a qué teclas ir.
                </div>
                <div class="piano-cheat-mini">
                    <b>💃 Regla #2: ¿Qué significa <code>3/4</code> y los circulitos <code>1 - 2 - 3</code>?</b><br>
                    Canciones como <i>In The Pool</i> o <i>El Castillo Vagabundo</i> tienen ritmo de vals (se cuentan de a tres):<br>
                    • El circulito <b>1 (Rosa / sonido más agudo "TUC")</b> es el <b>pulso fuerte</b>: casi siempre ahí es donde entra el acorde de tu mano izquierda.<br>
                    • Los circulitos <b>2 y 3 ("tic - tic")</b> son los pulsos que completan el compás: <i>"UN - dos - tres, UN - dos - tres"</i>.
                </div>
                <div class="piano-cheat-mini">
                    <b>🐢 Regla #3: ¿Qué es BPM y cómo empezar?</b><br>
                    <b>BPM</b> = golpes por minuto (60 BPM = 1 golpe por segundo). Si la canción original va a <code>84 BPM</code>, empezá bajándolo con <b>"- Lento"</b> a <code>55 o 60 BPM</code>, y subilo gradualmente a medida que te salga limpio.
                </div>
            </div>
        `;
    } else {
        contentHtml = `
            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;line-height:1.6">
                <div style="background:var(--primary-light);padding:14px 16px;border-radius:12px;border-left:4px solid var(--primary)">
                    <b>Cómo sacar una canción de verdad paso a paso (sin atajos)</b><br>
                    Los pianistas siempre estudian <b>manos separadas primero</b> y recién después las juntan, usando los 3 escalones de cada parte:
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">
                    <div class="piano-cheat-mini">
                        <b>Escalón 1 · ✋ Mano Derecha</b><br>
                        La app te ilumina cada nota de la melodía y su ubicación física en el teclado. Repetí la frase hasta que tu mano derecha vaya sola sin dudar.
                    </div>
                    <div class="piano-cheat-mini">
                        <b>Escalón 2 · 🤚 Acordes Reales (MI)</b><br>
                        Practicá los acordes completos de la mano izquierda respetando la digitación (<code>5 - 3 - 1</code>) y probando inversiones para enlazarlos sin saltos bruscos.
                    </div>
                    <div class="piano-cheat-mini">
                        <b>Escalón 3 · 🙌 Juntar Ambas Manos</b><br>
                        Mirá las columnas con <b>⚡ JUNTAS</b> para ver en qué nota exacta cae cada acorde. Usá <b>🐢 Reproducir Lento</b>, sacala despacio y después subí a velocidad real.
                    </div>
                </div>
            </div>
        `;
    }

    const html = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
            ${tabBtn('quickstart', '🚀 Cómo empezar de cero')}
            ${tabBtn('inversion', '🔄 ¿Qué es una Inversión?')}
            ${tabBtn('metronome', '⏱ ¿Cómo usar el Metrónomo?')}
        </div>
        ${contentHtml}
    `;

    openModal('🎹 Guía Práctica sin Teoría Pesada', html);
    const modalEl = document.getElementById('modal');
    if (modalEl) modalEl.style.maxWidth = '700px';
    const saveBtn = document.getElementById('modalSave');
    const cancelBtn = document.getElementById('modalCancel');
    if (cancelBtn) cancelBtn.style.display = 'none';
    if (saveBtn) {
        saveBtn.textContent = '¡Entendido!';
        saveBtn.onclick = closeModal;
    }
}

function pianoDemoInversionComparison(useInversion) {
    // A major: A3-C#4-E4 (57, 61, 64)
    // Without inversion -> F#m root: F#3-A3-C#4 (54, 57, 61) [shifts whole hand down] or F#4-A4-C#5 (66, 69, 73) [big jump!]
    // With 1st inversion -> F#m/A: A3-C#4-F#4 (57, 61, 66) [57 and 61 stay still, only 64->66 moves!]
    const chordA = [57, 61, 64];
    const chordFsm = useInversion ? [57, 61, 66] : [66, 69, 73];
    pianoPlayMidis(chordA, false);
    setTimeout(() => {
        pianoPlayMidis(chordFsm, false);
    }, 1050);
}

// Expose globals for inline handlers
window.renderPersonalPiano = renderPersonalPiano;
window.cleanupPianoResources = cleanupPianoResources;
window.switchPianoSubTab = switchPianoSubTab;
window.setPianoNotation = setPianoNotation;
window.setPianoDiagramHand = setPianoDiagramHand;
window.togglePianoAutoVoiceLeading = togglePianoAutoVoiceLeading;
window.togglePianoInspectorOpen = togglePianoInspectorOpen;
window.selectPianoSong = selectPianoSong;
window.setPianoSongFilter = setPianoSongFilter;
window.onPianoSongSearch = onPianoSongSearch;
window.shiftPianoSongTranspose = shiftPianoSongTranspose;
window.resetPianoSongTranspose = resetPianoSongTranspose;
window.savePianoSongTranspose = savePianoSongTranspose;
window.pianoInspectAndPlayChord = pianoInspectAndPlayChord;
window.setPianoInspectorInversion = setPianoInspectorInversion;
window.pianoPlaySectionRH = pianoPlaySectionRH;
window.pianoOnKeyPress = pianoOnKeyPress;
window.selectPianoExplorerRoot = selectPianoExplorerRoot;
window.selectPianoExplorerQuality = selectPianoExplorerQuality;
window.selectPianoExplorerInversion = selectPianoExplorerInversion;
window.setPianoExplorerHand = setPianoExplorerHand;
window.selectPianoSlashBass = selectPianoSlashBass;
window.togglePianoSustain = togglePianoSustain;
window.togglePianoIdentifyMode = togglePianoIdentifyMode;
window.clearPianoIdentifyMidis = clearPianoIdentifyMidis;
window.pianoLoadChordIntoExplorer = pianoLoadChordIntoExplorer;
window.pianoPlayProgressionSequence = pianoPlayProgressionSequence;
window.pianoPlayCurrentExplorerChord = pianoPlayCurrentExplorerChord;
window.pianoPlayMidis = pianoPlayMidis;
window.pianoPlayNote = pianoPlayNote;
window.pianoPlayPhraseText = pianoPlayPhraseText;
window.onPianoTranslatorInput = onPianoTranslatorInput;
window.togglePianoMetronome = togglePianoMetronome;
window.adjustPianoMetroBpm = adjustPianoMetroBpm;
window.togglePianoAutoScroll = togglePianoAutoScroll;
window.setPianoAutoScrollSpeed = setPianoAutoScrollSpeed;
window.togglePianoSongFav = togglePianoSongFav;
window.logPianoPracticeUI = logPianoPracticeUI;
window.deletePianoSongUI = deletePianoSongUI;
window.openPianoSongModal = openPianoSongModal;
window.addPianoModalSectionRow = addPianoModalSectionRow;
window.removePianoModalSectionRow = removePianoModalSectionRow;
window.openPianoProgressionModal = openPianoProgressionModal;
window.deletePianoProgressionUI = deletePianoProgressionUI;
window.pianoStopDemoPlayback = pianoStopDemoPlayback;
window.setPianoSongViewMode = setPianoSongViewMode;
window.pianoOpenPartInCoach = pianoOpenPartInCoach;
window.selectPianoCoachPart = selectPianoCoachPart;
window.setPianoCoachStage = setPianoCoachStage;
window.setPianoCoachNoteIdx = setPianoCoachNoteIdx;
window.stepPianoCoachNote = stepPianoCoachNote;
window.setPianoCoachChordIdx = setPianoCoachChordIdx;
window.setPianoCoachChordInversion = setPianoCoachChordInversion;
window.togglePianoPartLearnedUI = togglePianoPartLearnedUI;
window.pianoPlayCoachStage1Demo = pianoPlayCoachStage1Demo;
window.pianoPreviewSingleBeat = pianoPreviewSingleBeat;
window.pianoPlayHandsTogetherSection = pianoPlayHandsTogetherSection;
window.pianoPlayFullSongComplete = pianoPlayFullSongComplete;
window.openPianoHelpModal = openPianoHelpModal;
window.pianoDemoInversionComparison = pianoDemoInversionComparison;
