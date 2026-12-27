// CONFIGURATION: Centralized Data Sources
const DATA_SOURCES = {
    YOUTUBE_SHEET: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRiDyVmggeaqz_LdLPvowRFuIbCkmBiSMm-VVpns4K4FEJNZ1qhekQBhqDRakZOguK66bB7S5MD-pTc/pub?gid=0&single=true&output=csv"
};

// Global Store: Initialized with your latest April 2026 manual data
let tracks = [
    { name: "Das Tal (Ansaw) | Track 1", views: 19494046 },
    { name: "Sememene (GuReggae) | Track 5", views: 8924443 },
    { name: "Jember | Track 18", views: 8182369 },
    { name: "Shih Bibal | Track 9", views: 7959241 },
    { name: "Ze Tsedal | Track 14", views: 6746754 },
    { name: "Merema | Track 15", views: 6733149 },
    { name: "Tsion Mushraye | Track 6", views: 6123215 },
    { name: "Merkeb | Track 16", views: 6086447 },
    { name: "Bilchita | Track 12", views: 5324295 },
    { name: "Tayegn | Track 10", views: 4561374 },
    { name: "Etorika | Track 2", views: 4367936 },
    { name: "Sema Erase | Track 17", views: 4306250 },
    { name: "Samnew | Track 3", views: 4189241 },
    { name: "Tintago | Track 7", views: 4149445 },
    { name: "Yeazo Emba | Track 13", views: 4078753 },
    { name: "Tewedaj | Track 4", views: 3742443 },
    { name: "Bemeskotu | Track 11", views: 3504700 },
    { name: "Yemaereg Tig | Track 8", views: 2796773 }
];

let currentPop = 8288312916; // April 2026 Baseline

// 1. Fetch Dynamic Data from Google Sheets
async function fetchUniversalData() {
    try {
        const response = await fetch(DATA_SOURCES.YOUTUBE_SHEET);
        const csvData = await response.text();
        const rows = csvData.split(/\r?\n/).filter(row => row.trim() !== "").slice(1);
        
        const freshTracks = rows.map((row) => {
            const cols = row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
            if (cols.length < 2) return null;
            const rawTitle = cols[0].replace(/"/g, '').trim();
            const rawViewString = cols[1].replace(/[^0-9]/g, '').trim();
            const viewCount = parseInt(rawViewString, 10) || 0;
            if (rawTitle.toUpperCase().includes("GRAND TOTAL") || !rawTitle) return null;
            return { name: rawTitle, views: viewCount };
        }).filter(t => t !== null);

        if (freshTracks.length > 0) tracks = freshTracks;
        renderTracker();
    } catch (err) { 
        console.warn("Sheet Sync Offline - Using Local Ecosystem Data", err);
        renderTracker(); 
    }
}

// 2. Render Universal UI Components
function renderTracker() {
    const list = document.getElementById('media-list');
    const totalDisplay = document.getElementById('grand-total');
    if (!list || !totalDisplay) return;

    let total = tracks.reduce((sum, t) => sum + t.views, 0);
    
    const content = tracks.map((t, i) => `
        <div class="track-row-bordered" id="track-${i}">
            <span>TEDDY AFRO - ${t.name}</span>
            <span class="track-val-highlight">${t.views.toLocaleString()}</span>
        </div>
    `).join('');

    list.innerHTML = content + content; // Infinite scroll effect
    totalDisplay.innerText = total.toLocaleString();
}

// 3. Universal Real-Time Pulse (Every 1.5 Seconds)
setInterval(() => {
    // Update Population
    currentPop += Math.floor(Math.random() * 3) + 1;
    const popEl = document.getElementById('world-population');
    if (popEl) popEl.innerText = currentPop.toLocaleString();

    // Update Random Track Views
    if (tracks.length > 0) {
        const i = Math.floor(Math.random() * tracks.length);
        tracks[i].views += Math.floor(Math.random() * 30) + 10;
        renderTracker();
        
        // Visual feedback for update
        const matchingRows = document.querySelectorAll(`#track-${i}`);
        matchingRows.forEach(row => {
            row.classList.add('scale-up');
            setTimeout(() => row.classList.remove('scale-up'), 600);
        });
    }
}, 1500);

// Initialize on Load
window.onload = () => {
    fetchUniversalData();
    setInterval(fetchUniversalData, 60000); // Sync with Sheet every minute
};