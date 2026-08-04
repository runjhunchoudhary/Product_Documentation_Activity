import { db, ref, set, onValue } from "./firebase.js";

const defaultPlayers = [
    { name: "Apoorva", score: 0 },
    { name: "Dheeraj", score: 0 },
    { name: "Jatin", score: 0 },
    { name: "Lalita", score: 0 },
    { name: "Ranjit", score: 0 },
    { name: "Ruqaiyya", score: 0 },
    { name: "Utsav", score: 0 }
];

let players = [];

const playersRef = ref(db, "players");

// ----------------------
// Listen for realtime updates
// ----------------------

onValue(playersRef, (snapshot) => {

    if (snapshot.exists()) {

        players = snapshot.val();

    } else {

        players = [...defaultPlayers];

        set(playersRef, players);

    }

    renderLeaderboard();

});

// ----------------------
// Render Leaderboard
// ----------------------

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

    document.getElementById("championScore").innerHTML =
        players[0].score + " Points";
}

// ----------------------
// Add Points
// ----------------------

function addPoints(playerName, points) {

    const player = players.find(p => p.name === playerName);

    if (!player) return;

    player.score += points;

    set(playersRef, players);

}

// ----------------------
// Reset
// ----------------------

function resetScores() {

    players.forEach(player => {

        player.score = 0;

    });

    set(playersRef, players);

}

// ----------------------
// Winner
// ----------------------

function getWinner() {

    const winner = [...players].sort((a, b) => b.score - a.score)[0];

    alert(`🏆 Current Leader

${winner.name}

${winner.score} Points`);

}

// ----------------------
// Expose functions
// ----------------------

window.updateScore = function () {

    const player = document.getElementById("playerSelect").value;

    const points = parseInt(document.getElementById("points").value);

    if (isNaN(points)) {

        alert("Enter valid points");

        return;

    }

    addPoints(player, points);

    document.getElementById("points").value = "";

};

window.resetScores = resetScores;

window.showWinner = getWinner;
