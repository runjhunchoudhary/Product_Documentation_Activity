// ===============================
// DOCBATTLE SCOREBOARD
// ===============================

// Default Participants
const defaultPlayers = [
    { name: "Apoorva", score: 110 },
    { name: "Dheeraj", score: 20 },
    { name: "Jatin", score: 50 },
    { name: "Lalita", score: 190 },
    { name: "Ranjit", score: 0 },
    { name: "Ruqaiyya", score: 70 },
    { name: "Utsav", score: 50 }
];

// Load saved data
let players = JSON.parse(localStorage.getItem("docbattlePlayers")) || defaultPlayers;

// Save data
function savePlayers() {
    localStorage.setItem("docbattlePlayers", JSON.stringify(players));
}

// Render Leaderboard
function renderLeaderboard() {

    players.sort((a, b) => b.score - a.score);

    const leaderboard = document.getElementById("leaderboard");

    leaderboard.innerHTML = "";

    players.forEach((player, index) => {

        let rankClass = "";

        if (index === 0) rankClass = "first";
        else if (index === 1) rankClass = "second";
        else if (index === 2) rankClass = "third";

        leaderboard.innerHTML += `
        <div class="player ${rankClass}">
            <div class="player-left">

                <div class="rank">
                    ${index + 1}
                </div>

                <div class="avatar">
                    ${player.name.charAt(0)}
                </div>

                <div class="name">
                    ${player.name}
                </div>

            </div>

            <div class="score">
                ${player.score} pts
            </div>

        </div>
        `;
    });
    document.getElementById("championName").innerHTML = players[0].name;
    document.getElementById("championScore").innerHTML = players[0].score + " Points";

    savePlayers();
}

// Add Points
function addPoints(playerName, points) {

    const player = players.find(p => p.name === playerName);

    if (!player) {
        alert("Player not found!");
        return;
    }

    player.score += points;

    renderLeaderboard();

}

// Reset Scores
function resetScores() {

    players.forEach(player => {
        player.score = 0;
    });

    renderLeaderboard();

}

// Winner
function getWinner() {

    players.sort((a, b) => b.score - a.score);

    alert(
        `🏆 Current Leader\n\n${players[0].name}\n${players[0].score} Points`
    );

}

// Initialize
renderLeaderboard();


// =========================================
// QUICK COMMANDS
// =========================================

// Open browser console (F12)
// Then type:

// addPoints("Apoorva",10)
// addPoints("Dheeraj",7)
// addPoints("Jatin",5)
// addPoints("Lalita",2)

// getWinner()

// resetScores()
