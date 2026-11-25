---
layout: chapter
chapter: "08"
title: "BUILD YOUR FIRST PROJECT"
subtitle: "A quiz game made from the ideas you already know."
---

<!--
Pause here. Introduce the chapter motivation: A quiz game made from the ideas you already know. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: playground
---

::title::

# Start small: one question

::default::

<PythonPlayground :code='"print(\"Welcome to the Python quiz!\")\nscore = 0\nanswer = input(\"What is 2 + 3? \")\nif answer == \"5\":\n    score += 1\nprint(\"Score:\", score)"' :title='"A one-question game"' :sample-output='"Welcome to the Python quiz!\nWhat is 2 + 3? \nScore: 1"' :inputs='"5"' :editor-height='"125px"' />

<p class="small">First display a welcome message. Read text, compare it with the answer, and update the score.</p>

<!--
Explain start small: one question in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: text
---

::title::

# Organize the game before expanding it

::default::

<v-clicks>

1. Store each question as a dictionary with `prompt` and `answer` keys.
2. Keep those dictionaries in a list.
3. Define `ask(question)` to return 1 for correct, 0 otherwise.
4. Loop through the list and add each returned point.
5. Print the final score with the number of questions.

</v-clicks>

<div class="takeaway">No new magic. Values + choices + loops + functions.</div>

<!--
Explain organize the game before expanding it in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Play your Python quiz

::default::

<PythonPlayground :code='"def ask(question):\n    answer = input(question[\"prompt\"])\n    if answer == question[\"answer\"]:\n        print(\"Correct!\")\n        return 1\n    print(\"Try that one again next time.\")\n    return 0\n\nquestions = [\n    {\"prompt\": \"What is 2 + 3? \", \"answer\": \"5\"},\n    {\"prompt\": \"First list index? \", \"answer\": \"0\"}\n]\nprint(\"Welcome to the Python quiz!\")\nscore = 0\nfor question in questions:\n    score += ask(question)\nprint(\"Final score:\", score, \"of\", len(questions))"' :title='"The complete game"' :sample-output='"Welcome to the Python quiz!\nWhat is 2 + 3? \nCorrect!\nFirst list index? \nCorrect!\nFinal score: 2 of 2"' :inputs='"5\n0"' :editor-height='"170px"' :font-size='14' :console-height='"70px"' />

<!--
Execute the finished game and answer each prompt. Expect Final score: 2 of 2 for 5 and 0. Now deliberately answer one incorrectly. Explain exact text comparison: spaces and capitalization count. Edit a prompt and its matching answer, then replay. The editor scrolls; walk through the full code before running. No packages or backend are involved.
-->
