def ask(question):
    answer = input(question["prompt"])
    if answer == question["answer"]:
        print("Correct!")
        return 1
    print("Try that one again next time.")
    return 0

questions = [
    {"prompt": "What is 2 + 3? ", "answer": "5"},
    {"prompt": "First list index? ", "answer": "0"}
]
print("Welcome to the Python quiz!")
score = 0
for question in questions:
    score += ask(question)
print("Final score:", score, "of", len(questions))
