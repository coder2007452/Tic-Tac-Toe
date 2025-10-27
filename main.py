def print_board(board):
    """Prints the Tic-Tac-Toe board"""
    for row in board:
        print(" | ".join(row))
        print("-" * 9)

def check_winner(board, player):
    """Checks if the player has won"""
    # Check rows, columns, and diagonals
    for i in range(3):
        if all(cell == player for cell in board[i]) or all(board[j][i] == player for j in range(3)):
            return True
    if all(board[i][i] == player for i in range(3)) or all(board[i][2 - i] == player for i in range(3)):
        return True
    return False

def is_draw(board):
    """Checks if the game is a draw"""
    return all(cell in ["X", "O"] for row in board for cell in row)

def tic_tac_toe():
    """Main function to run the Tic-Tac-Toe game"""
    board = [[" " for _ in range(3)] for _ in range(3)]
    players = ["X", "O"]
    turn = 0

    print("\n🎮 Welcome to Tic-Tac-Toe!\n")
    print_board(board)

    while True:
        player = players[turn % 2]
        print(f"\nPlayer {player}, it's your turn!")

        # Get valid input
        while True:
            try:
                row, col = map(int, input("Enter row and column (1-3 1-3): ").split())
                if board[row - 1][col - 1] == " ":
                    board[row - 1][col - 1] = player
                    break
                else:
                    print("⚠️ Cell already taken. Choose another!")
            except (ValueError, IndexError):
                print("⚠️ Invalid input! Enter numbers between 1-3 for row and column.")

        print_board(board)

        # Check win or draw
        if check_winner(board, player):
            print(f"🎉 Player {player} wins! 🏆")
            break
        if is_draw(board):
            print("😲 It's a draw! 🤝")
            break

        turn += 1

if __name__ == "__main__":
    tic_tac_toe()
