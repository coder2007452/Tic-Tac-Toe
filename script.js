const board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

let currentPlayer = "X";

document.querySelectorAll(".cell").forEach(cell => {
    cell.addEventListener("click", () => {
        const row = cell.getAttribute("data-row");
        const col = cell.getAttribute("data-col");

        if (board[row][col] === "") {
            board[row][col] = currentPlayer;
            cell.textContent = currentPlayer;
            cell.classList.add("taken");

            if (checkWinner(currentPlayer)) {
                showPopup(`🎉 Player ${currentPlayer} Wins! 🏆`);
                return;
            }

            if (isDraw()) {
                showPopup("😲 It's a Draw! 🤝");
                return;
            }

            currentPlayer = currentPlayer === "X" ? "O" : "X";
            document.getElementById("currentPlayer").textContent = currentPlayer;
        }
    });
});

function checkWinner(player) {
    // Check rows and columns
    for (let i = 0; i < 3; i++) {
        if (board[i].every(cell => cell === player) || board.every(row => row[i] === player)) {
            return true;
        }
    }

    // Check diagonals
    if (
        (board[0][0] === player && board[1][1] === player && board[2][2] === player) ||
        (board[0][2] === player && board[1][1] === player && board[2][0] === player)
    ) {
        return true;
    }

    return false;
}

function isDraw() {
    return board.flat().every(cell => cell !== "");
}

function showPopup(message) {
    document.getElementById("popupMessage").textContent = message;
    document.getElementById("popup").classList.remove("hidden");
}

function resetGame() {
    board.forEach(row => row.fill(""));
    document.querySelectorAll(".cell").forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("taken");
    });

    currentPlayer = "X";
    document.getElementById("currentPlayer").textContent = currentPlayer;
    document.getElementById("popup").classList.add("hidden");
}
