// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu after clicking a link
document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// ==========================================
// 1B. UNLOCK FULL POTENTIAL IMAGE TOGGLE
// ==========================================
const unlockPotentialBtn = document.getElementById('unlock-potential-btn');
const potentialShowcase = document.getElementById('potential-showcase');

if (unlockPotentialBtn && potentialShowcase) {
    unlockPotentialBtn.addEventListener('click', () => {
        const isHidden = potentialShowcase.classList.toggle('hidden');
        unlockPotentialBtn.setAttribute('aria-expanded', String(!isHidden));
    });
}

// ==========================================
// 2. PROJECT CATEGORY FILTER
// ==========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-box');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectCards.forEach((card) => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hide-project');
            } else {
                card.classList.add('hide-project');
            }
        });
    });
});

// ==========================================
// 3. COPY EMAIL TO CLIPBOARD
// ==========================================
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyFeedback = document.getElementById('copy-feedback');

copyEmailBtn.addEventListener('click', () => {
    const email = 'marklorencecamacho@gmail.com';
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
        copyFeedback.textContent = `Email: ${email}`;
        return;
    }

    navigator.clipboard.writeText(email).then(() => {
        copyFeedback.textContent = `Copied ${email} to clipboard!`;
        setTimeout(() => {
            copyFeedback.textContent = '';
        }, 3000);
    }).catch(() => {
        copyFeedback.textContent = `Email: ${email}`;
    });
});

// ==========================================
// 4. THEME CUSTOMIZER & LOCAL STORAGE
// ==========================================
const toggleBtn = document.getElementById('theme-toggle-btn');
const themePanel = document.getElementById('theme-panel');
const presetSelect = document.getElementById('preset-select');
const resetBtn = document.getElementById('reset-theme-btn');

const bgPicker = document.getElementById('bg-picker');
const cardPicker = document.getElementById('card-picker');
const accentPicker = document.getElementById('accent-picker');
const textPicker = document.getElementById('text-picker');

const themes = {
    dark: {
        bg: '#0f172a',
        card: '#1e293b',
        cardHover: '#334155',
        text: '#f8fafc',
        muted: '#94a3b8',
        accent: '#38bdf8',
        border: '#334155'
    },
    light: {
        bg: '#f8fafc',
        card: '#ffffff',
        cardHover: '#e2e8f0',
        text: '#0f172a',
        muted: '#475569',
        accent: '#0284c7',
        border: '#cbd5e1'
    },
    forest: {
        bg: '#061a14',
        card: '#0d2b22',
        cardHover: '#164235',
        text: '#ecfdf5',
        muted: '#6ee7b7',
        accent: '#10b981',
        border: '#164235'
    },
    sunset: {
        bg: '#1c1017',
        card: '#2d1a24',
        cardHover: '#422534',
        text: '#fff1f2',
        muted: '#fda4af',
        accent: '#fb7185',
        border: '#422534'
    }
};

function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return null;
    const num = parseInt(clean, 16);
    if (Number.isNaN(num)) return null;
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
    };
}

function mixHex(hexA, hexB, weightA = 0.5) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    if (!a || !b) return hexA;
    const w = Math.max(0, Math.min(1, weightA));
    const mixChannel = (c1, c2) => Math.round(c1 * w + c2 * (1 - w));
    const toHex = (n) => n.toString(16).padStart(2, '0');
    return `#${toHex(mixChannel(a.r, b.r))}${toHex(mixChannel(a.g, b.g))}${toHex(mixChannel(a.b, b.b))}`;
}

toggleBtn.addEventListener('click', () => {
    const isHidden = themePanel.classList.toggle('hidden');
    toggleBtn.setAttribute('aria-expanded', String(!isHidden));
});

function applyTheme(themeObj) {
    if (!themeObj || !themeObj.bg || !themeObj.card || !themeObj.text || !themeObj.accent) {
        return;
    }

    const root = document.documentElement;
    root.style.setProperty('--bg-color', themeObj.bg);
    root.style.setProperty('--card-color', themeObj.card);
    root.style.setProperty('--card-hover', themeObj.cardHover || mixHex(themeObj.card, themeObj.text, 0.9));
    root.style.setProperty('--text-main', themeObj.text);
    root.style.setProperty('--text-muted', themeObj.muted || mixHex(themeObj.text, themeObj.bg, 0.7));
    root.style.setProperty('--accent-color', themeObj.accent);
    root.style.setProperty('--border-color', themeObj.border || mixHex(themeObj.card, themeObj.text, 0.82));

    bgPicker.value = themeObj.bg;
    cardPicker.value = themeObj.card;
    accentPicker.value = themeObj.accent;
    textPicker.value = themeObj.text;

    try {
        localStorage.setItem('portfolioTheme', JSON.stringify(themeObj));
    } catch {
        // Ignore storage quota or privacy mode errors
    }
}

presetSelect.addEventListener('change', (e) => {
    const selected = e.target.value;
    if (themes[selected]) {
        applyTheme(themes[selected]);
        try {
            localStorage.setItem('portfolioPresetName', selected);
        } catch {
            // Ignore storage errors
        }
    }
});

function handleCustomColor() {
    presetSelect.value = 'custom';
    const bg = bgPicker.value;
    const card = cardPicker.value;
    const text = textPicker.value;
    const accent = accentPicker.value;

    const customTheme = {
        bg,
        card,
        cardHover: mixHex(card, text, 0.88),
        text,
        muted: mixHex(text, bg, 0.68),
        accent,
        border: mixHex(card, text, 0.82)
    };

    applyTheme(customTheme);
    try {
        localStorage.setItem('portfolioPresetName', 'custom');
    } catch {
        // Ignore storage errors
    }
}

bgPicker.addEventListener('input', handleCustomColor);
cardPicker.addEventListener('input', handleCustomColor);
accentPicker.addEventListener('input', handleCustomColor);
textPicker.addEventListener('input', handleCustomColor);

resetBtn.addEventListener('click', () => {
    presetSelect.value = 'dark';
    applyTheme(themes.dark);
    try {
        localStorage.setItem('portfolioPresetName', 'dark');
    } catch {
        // Ignore storage errors
    }
});

window.addEventListener('DOMContentLoaded', () => {
    try {
        const savedTheme = localStorage.getItem('portfolioTheme');
        const savedPreset = localStorage.getItem('portfolioPresetName');

        if (savedTheme) {
            const parsed = JSON.parse(savedTheme);
            applyTheme(parsed);
        }
        if (savedPreset && (themes[savedPreset] || savedPreset === 'custom')) {
            presetSelect.value = savedPreset;
        }
    } catch {
        // Fall back to default theme if stored JSON is invalid
    }
});

// ==========================================
// 5. VOLUNTARY SUPPORT WAIVER GIMMICK
// ==========================================
const openWaiverBtn = document.getElementById('open-waiver-btn');
const closeWaiverBtn = document.getElementById('close-waiver-btn');
const doneWaiverBtn = document.getElementById('done-waiver-btn');
const waiverModal = document.getElementById('waiver-modal');

const waiverForm = document.getElementById('waiver-form');
const waiverFormView = document.getElementById('waiver-form-view');
const waiverReceiptView = document.getElementById('waiver-receipt-view');

const signerNameInput = document.getElementById('signer-name');
const pledgeAmountInput = document.getElementById('pledge-amount');
const agreeCheckInput = document.getElementById('agree-check');
const receiptName = document.getElementById('receipt-name');
const receiptAmount = document.getElementById('receipt-amount');

function openWaiver() {
    waiverFormView.classList.remove('hidden');
    waiverReceiptView.classList.add('hidden');
    waiverModal.classList.remove('hidden');
    signerNameInput.focus();
}

function closeWaiver() {
    const wasOpen = !waiverModal.classList.contains('hidden');
    waiverModal.classList.add('hidden');
    waiverForm.reset();
    if (wasOpen) {
        openWaiverBtn.focus();
    }
}

openWaiverBtn.addEventListener('click', openWaiver);
closeWaiverBtn.addEventListener('click', closeWaiver);
doneWaiverBtn.addEventListener('click', closeWaiver);

waiverModal.addEventListener('click', (e) => {
    if (e.target === waiverModal) {
        closeWaiver();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (!waiverModal.classList.contains('hidden')) {
        closeWaiver();
    } else if (!themePanel.classList.contains('hidden')) {
        themePanel.classList.add('hidden');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.focus();
    }
});

waiverForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = signerNameInput.value.trim();
    const rawAmount = Number(pledgeAmountInput.value);

    if (!name) {
        signerNameInput.focus();
        return;
    }

    if (!Number.isFinite(rawAmount) || rawAmount <= 0 || rawAmount > 1000000000) {
        pledgeAmountInput.focus();
        return;
    }

    if (agreeCheckInput && !agreeCheckInput.checked) {
        agreeCheckInput.focus();
        return;
    }

    const formattedAmount = `₱${rawAmount.toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;

    receiptName.textContent = name;
    receiptAmount.textContent = formattedAmount;

    waiverFormView.classList.add('hidden');
    waiverReceiptView.classList.remove('hidden');
});