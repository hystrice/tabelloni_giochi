// DATI CLUEDO
const cluedoData = {
    sospetti: ["Miss Scarlett", "Col. Mustard", "Mrs. White", "Mr. Green", "Mrs. Peacock", "Prof. Plum"],
    armi: ["Candeliere", "Coltello", "Tubo di Piombo", "Pistola", "Corda", "Chiave Inglese"],
    stanze: ["Cucina", "Sala da Ballo", "Veranda", "Sala da Pranzo", "Salotto", "Hall", "Studio", "Biblioteca", "Stanza dei Giochi"]
};

// GIOCATORI GLOBALI CLUEDO
let giocatori = ["Io", "G2", "G3", "G4", "G5", "G6"];

// RIFERIMENTI CELLE ATTIVE PER I MENU
let activeCluedoCell = null;
let activeFugitiveCell = null;

// NAVIGAZIONE HUB
function loadGame(gameType) {
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    
    const container = document.getElementById('game-container');
    const title = document.getElementById('game-title');
    
    if (gameType === 'cluedo') {
        title.innerText = "🔍 Cluedo Notebook";
        container.innerHTML = generateCluedoHTML();
    } else if (gameType === 'fugitive') {
        title.innerText = "🏃‍♂️ Fugitive Tracker";
        container.innerHTML = generateFugitiveHTML();
    }
}

function goHome() {
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('home-screen').classList.remove('hidden');
    document.getElementById('game-container').innerHTML = '';
}

// COSTRUZIONE TABELLA CLUEDO
function generateCluedoHTML() {
    let html = `<div class="cluedo-table-container">`;
    
    // Intestazione Nomi
    html += `<div class="cluedo-row header-row">
        <div class="sticky-col">Elementi</div>
        <div class="scrollable-cols-container">`;
    giocatori.forEach((g, index) => {
        html += `
        <div class="cluedo-cell header-cell">
            <span id="player-name-${index}">${g}</span>
            <button class="edit-player-btn" onclick="editPlayerName(${index})">⚙️</button>
        </div>`;
    });
    html += `</div></div>`;

    // Categorie e elementi
    for (const [categoria, elementi] of Object.entries(cluedoData)) {
        html += `<div class="category-divider">${categoria.toUpperCase()}</div>`;
        
        elementi.forEach((elemento, index) => {
            const rowId = `row-${categoria}-${index}`;
            html += `
            <div class="cluedo-row" id="${rowId}">
                <div class="sticky-col" onclick="toggleRowStrike('${rowId}')">
                    <span class="strike-indicator">➖</span> ${elemento}
                </div>
                <div class="scrollable-cols-container">`;
                
                giocatori.forEach(() => {
                    html += `<div class="cluedo-cell marker-cell" onclick="openMarkerMenu(this)"></div>`;
                });
                
            html += `</div></div>`;
        });
    }
    html += `</div>`;
    return html;
}

// COSTRUZIONE GRIGLIA FUGITIVE (6 colonne x 7 righe = 0-42)
function generateFugitiveHTML() {
    let html = `<div class="fugitive-grid">`;
    for (let i = 0; i <= 42; i++) {
        html += `
            <div class="fugitive-card" onclick="openFugitiveMenu(this)">
                <span class="fugitive-number">${i}</span>
                <span class="fugitive-marker"></span>
            </div>
        `;
    }
    html += `</div>`;
    return html;
}

// --- LOGICA INTERFACCIA CLUEDO (Agganciata a Window) ---
window.openMarkerMenu = function(cell) {
    activeCluedoCell = cell;
    document.getElementById('marker-menu-overlay').classList.remove('hidden');
};

window.closeMarkerMenu = function() {
    document.getElementById('marker-menu-overlay').classList.add('hidden');
    activeCluedoCell = null;
};

window.changeMarker = function(value) {
    if (!activeCluedoCell) return;
    
    activeCluedoCell.innerText = value;
    activeCluedoCell.classList.remove('marker-x', 'marker-v', 'marker-num');
    
    if (value === "❌") activeCluedoCell.classList.add('marker-x');
    else if (value === "✅") activeCluedoCell.classList.add('marker-v');
    else if (value !== "") activeCluedoCell.classList.add('marker-num');
    
    closeMarkerMenu();
};

window.toggleRowStrike = function(rowId) {
    const row = document.getElementById(rowId);
    if (row) row.classList.toggle('row-strikethrough');
};

window.editPlayerName = function(index) {
    const nuovoNome = prompt("Nome giocatore:", giocatori[index]);
    if (nuovoNome !== null && nuovoNome.trim() !== "") {
        giocatori[index] = nuovoNome.trim();
        const el = document.getElementById(`player-name-${index}`);
        if (el) el.innerText = giocatori[index];
    }
};

// --- LOGICA INTERFACCIA FUGITIVE (Agganciata a Window) ---
window.openFugitiveMenu = function(cell) {
    activeFugitiveCell = cell;
    document.getElementById('fugitive-menu-overlay').classList.remove('hidden');
};

window.closeFugitiveMenu = function() {
    document.getElementById('fugitive-menu-overlay').classList.add('hidden');
    activeFugitiveCell = null;
};

window.changeFugitiveMarker = function(value) {
    if (!activeFugitiveCell) return;
    
    const markerSpan = activeFugitiveCell.querySelector('.fugitive-marker');
    markerSpan.innerText = value;
    
    markerSpan.classList.remove('f-pallino', 'f-croce', 'f-v');
    activeFugitiveCell.classList.remove('card-selected');
    
    if (value === '●') { markerSpan.classList.add('f-pallino'); activeFugitiveCell.classList.add('card-selected'); }
    else if (value === '✗') { markerSpan.classList.add('f-croce'); activeFugitiveCell.classList.add('card-selected'); }
    else if (value === '∧') { markerSpan.classList.add('f-v'); activeFugitiveCell.classList.add('card-selected'); }
    
    closeFugitiveMenu();
};