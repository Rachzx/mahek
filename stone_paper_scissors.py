import random

CHOICES = ["stone", "paper", "scissors"]

# Each choice beats the one it points to
BEATS = {
    "stone": "scissors",
    "paper": "stone",
    "scissors": "paper",
}

user_score = 0
computer_score = 0

print("Welcome to Stone Paper Scissors!")

while True:
    user = input("\nEnter stone, paper or scissors (or 'quit' to stop): ").strip().lower()

    if user == "quit":
        break

    if user not in CHOICES:
        print("Invalid choice, try again.")
        continue

    computer = random.choice(CHOICES)
    print("Computer chose:", computer)

    if user == computer:
        print("It's a tie!")
    elif BEATS[user] == computer:
        print("You win!")
        user_score += 1
    else:
        print("Computer wins!")
        computer_score += 1

    print("Score -> You:", user_score, "| Computer:", computer_score)

print("\nFinal score -> You:", user_score, "| Computer:", computer_score)
print("Thanks for playing!")
