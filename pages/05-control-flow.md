---
layout: chapter
chapter: "05"
title: "CONTROL FLOW"
subtitle: "Choose a path. Repeat a useful instruction."
---

<!--
Pause here. Introduce the chapter motivation: Choose a path. Repeat a useful instruction. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: media-text
---

::title::

# One condition. Two possible paths.

::default::

```python
age = 18
if age >= 18:
    print("Adult")
else:
    print("Minor")
```

::media::

<ConditionFlow/>

<!--
First explain sequential execution: ordinarily the next instruction runs. if changes that by testing a Boolean. Use the Age control to cross 18 and inspect the selected path. Only one branch runs. The colon opens a block; indentation identifies the instructions in that block.
-->

---
layout: playground
---

::title::

# Try a different condition

::default::

<PythonChallenge :instruction='"Change the condition so 25 degrees counts as hot."' :code='"temperature = 25\nif temperature > 25:\n    print(\"It is hot\")\nelse:\n    print(\"It is cold\")"' :solution='"temperature = 25\nif temperature >= 25:\n    print(\"It is hot\")\nelse:\n    print(\"It is cold\")"' :expected='"It is hot"' :hints='["Should the boundary value be included?", "Use >= to include equality."]' :kind='"condition"' />

<!--
Explain try a different condition in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# More than two possibilities

::default::

<PythonPlayground :code='"grade = 75\nif grade >= 90:\n    print(\"Excellent\")\nelif grade >= 60:\n    print(\"Passed\")\nelse:\n    print(\"Keep practicing\")"' :title='"Choose a grade"' :sample-output='"Passed"' />

<p class="small"><code>elif</code> means “otherwise, if”. Python takes the first true branch and skips the rest.</p>

<!--
Explain more than two possibilities in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: figure-text
---

::title::

# Repeat with a for loop

::default::

`range(5)` supplies `0, 1, 2, 3, 4`. The stop value is **excluded**.

::figure::

<LoopAnimation/>

<!--
Use Next step to move through the loop. Explain i as a name receiving each successive value. Previous is a visual replay control, not a reversal of Python execution. Play and Pause automate the same deterministic steps. Increase the count. Ask which number appears last for range(3). Expected: 2.
-->

---
layout: playground
---

::title::

# Repeat while a condition is true

::default::

<PythonPlayground :code='"count = 0\nwhile count < 5:\n    print(count)\n    count += 1"' :title='"A loop that stops"' :sample-output='"0\n1\n2\n3\n4"' />

<p class="small"><code>count += 1</code> means <code>count = count + 1</code>. Without an update, the condition may stay true forever. Stop and timeout protect this presentation.</p>

<!--
Explain repeat while a condition is true in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Predict, then experiment

::default::

<PythonChallenge :instruction='"Predict the output. Then change range(3) to range(5) and run again."' :code='"for i in range(3):\n    print(i)"' :solution='"for i in range(5):\n    print(i)"' :expected='"0\n1\n2\n3\n4"' :hints='["The sequence starts at zero.", "range(5) stops before 5."]' :kind='"predict"' />

<!--
Explain predict, then experiment in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->
