---
layout: chapter
chapter: "09"
title: "YOU CAN WRITE CODE"
subtitle: "The next program starts with your idea."
---

<!--
Pause here. Introduce the chapter motivation: The next program starts with your idea. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: text
---

::title::

# Connect the ideas

::default::

<v-clicks>

- **Values and types** represent information.
- **Names and collections** organize that information.
- **Operators and conditions** calculate and choose.
- **Loops** repeat instructions.
- **Functions** package reusable tasks.

</v-clicks>

<div class="takeaway">Read → predict → run → change → explain.</div>

<!--
Ask the audience to identify each concept in the quiz game. Expected: score is a named integer, questions is a list of dictionaries, if checks the answer, for repeats, ask is a function. Remind them that small programs can be built one working step at a time.
-->

---
layout: playground
---

::title::

# Your final challenge

::default::

<PythonChallenge :instruction='"Write a function double(number) and print double(6)."' :code='"def double(number):\n    return 0\n\nprint(double(6))"' :solution='"def double(number):\n    return number * 2\n\nprint(double(6))"' :expected='"12"' :hints='["Use the parameter, rather than hard-coding 12.", "Multiply number by 2 and return the result."]' :kind='"function"' />

<!--
Explain your final challenge in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: conclusion
---

::title::

# Keep your first steps small

::default::

**Common traps**

Quotes around text · `=` versus `==` · missing colons · inconsistent indentation · forgetting that indexes start at 0.

**Your next seven days**

Spend 15 minutes a day changing a small program. Try a shopping total, grade checker, or a new quiz.

**Reliable starting points**

[Python beginner guide](https://www.python.org/about/gettingstarted/) · [Official tutorial](https://docs.python.org/3/tutorial/) · [Python Tutor visualizer](https://pythontutor.com/)

<!--
The official tutorial is a reference that is easier after these basics; the Python beginner guide helps complete newcomers choose further practice. Read errors from the bottom up and check one change at a time. Ask each learner to name a tiny program they could make. These links need internet; the local presentation does not.
-->
