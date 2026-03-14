/* =====================================================
   1. CARD SYSTEM
===================================================== */
function openMomCard(card) {
    const stage = document.getElementById('stage');
    const entry = card.parentElement;
    const isActive = card.classList.contains('active');

    // Reset all cards first
    document.querySelectorAll('.mom-card').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.card-entry').forEach(e => e.classList.remove('selected'));

    if (!isActive) {
        card.classList.add('active');
        entry.classList.add('selected');
        stage.classList.add('dimmed');
        document.body.classList.add('card-active');
    } else {
        stage.classList.remove('dimmed');
        document.body.classList.remove('card-active');
    }
}

// Reset on background click
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BODY' || e.target.id === 'stage') {
        document.querySelectorAll('.mom-card').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.card-entry').forEach(e => e.classList.remove('selected'));
        document.body.classList.remove('card-active');

        const stage = document.getElementById('stage');
        if (stage) stage.classList.remove('dimmed');
    }
});


/* =====================================================
   2. INTRO SEQUENCE
===================================================== */
async function runSequence() {
    const audio = document.getElementById('bgMusic');
    const trigger = document.getElementById('start-trigger');
    const sequenceDiv = document.getElementById('message-sequence');
    const overlay = document.getElementById('audio-unlock');

    if (audio) audio.play().catch(() => {});
    if (trigger) trigger.style.display = 'none';
    if (sequenceDiv) sequenceDiv.style.display = 'block';

    const showText = (id, delay) => new Promise(res => {
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.classList.add('show');
            res();
        }, delay);
    });

    // Sequence Timeline
    await showText('seq1', 700);
    await showText('seq2', 2000);
    await showText('seq3', 2000);
    await showText('seq4', 1300); // YOU
    await showText('seq5', 800);  // ARE
    await showText('seq6', 950);  // THE
    await showText('seq7', 1050); // BEST
    await showText('seq8', 1100); // MOM
    await showText('seq9', 1150); // EVER!!!

    setTimeout(() => {
        if (overlay) overlay.classList.add('hidden-overlay');
        // Start CSS animations for cards/header/sidebars
        document.body.classList.add('start-animations');
    }, 2500);
}


/* =====================================================
   3. FINAL TRIBUTE
===================================================== */
const finalMessages = [
    "Im grateful to have you as my mom.",
    "You're strong.",
    "You're special.",
    "And you're important.",
    "Don't ever forget that you matter for us:)",
    "I hope you liked my creation:)",
    "Mahal na mahal kita mama!"
];

async function playFinalSequence() {
    const finalOverlay = document.getElementById('messageOverlay');
    const container = document.getElementById('finalTextContainer');
    const closeBtn = document.getElementById('finalCloseBtn');

    finalOverlay.style.display = 'flex';
    closeBtn.style.display = 'none';

    const playMsg = (text, time) => new Promise(res => {
        container.innerHTML = '';
        const p = document.createElement('p');
        p.className = 'final-line';
        p.innerText = text;
        container.appendChild(p);

        setTimeout(() => p.classList.add('show'), 100);
        setTimeout(() => {
            p.classList.remove('show');
            setTimeout(res, 1000);
        }, time);
    });

    await playMsg("Friday loading.......", 2000);

    for (const m of finalMessages) {
        await playMsg(m, 2500);
    }

    closeBtn.style.display = 'inline-block';
}

// Event listeners
document.getElementById('finalTouchBtn').addEventListener('click', playFinalSequence);

/* =====================================================
   4. EXIT TRANSITION (WITH POP-UP ANIMATION)
===================================================== */
document.getElementById('finalCloseBtn').addEventListener('click', () => {
    const container = document.getElementById('finalTextContainer');
    const closeBtn = document.getElementById('finalCloseBtn');
    const overlay = document.getElementById('messageOverlay');

    closeBtn.style.display = 'none';
    container.innerHTML = '';
    
    // Line 1: Friday closing...
    const p1 = document.createElement('p');
    p1.className = 'final-line'; // Start without 'show'
    p1.style.color = 'var(--mom-rose)';
    p1.innerText = "Friday closing...";
    container.appendChild(p1);

    // Trigger Fade In + Pop Up animation
    setTimeout(() => p1.classList.add('show'), 100);

    // Line 2: Goodbye and thankyou!
    setTimeout(() => {
        const p2 = document.createElement('p');
        p2.className = 'final-line'; // Start without 'show'
        p2.style.fontSize = '1.1rem';
        p2.style.marginTop = '10px';
        p2.innerText = "Goodbye and thankyou!";
        container.appendChild(p2);
        
        // Trigger Fade In + Pop Up animation
        setTimeout(() => p2.classList.add('show'), 100);
    }, 1200);

    // Final Fade Out of the whole screen
    setTimeout(() => {
        overlay.style.transition = "opacity 1.5s ease"; 
        overlay.style.opacity = "0";
        
        setTimeout(() => {
            location.reload();
        }, 1500);
    }, 4000); 
});