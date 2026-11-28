def poser(question):
    reponse = input(question["enonce"])
    if reponse == question["reponse"]:
        print("Bonne réponse !")
        return 1
    print("À revoir pour la prochaine fois.")
    return 0


questions = [
    {"enonce": "Combien font 2 + 3 ? ", "reponse": "5"},
    {"enonce": "Premier indice d’une liste ? ", "reponse": "0"},
]

print("Bienvenue dans le quiz Python !")
score = 0

for question in questions:
    score += poser(question)

print("Score final :", score, "sur", len(questions))
