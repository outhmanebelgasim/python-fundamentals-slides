---
layout: chapter
chapter: "02"
title: "VARIABLES"
subtitle: "Give values a name. Make your program change."
---

<!--
Pause here. Introduce the chapter motivation: Give values a name. Make your program change. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: text
---

::title::

# A few rules make instructions readable

::default::

```python
# This comment explains the next instruction
name = "Alice"
print(name)

if True:
    print("Four spaces inside this block")
```

Comments start with `#`. Python usually reads instructions from top to bottom. **Indentation groups instructions.**

Use names like `student_age`. Start with a letter or `_`; use letters, digits, and `_`. Names are case-sensitive; avoid keywords such as `if`.

<!--
Explain a few rules make instructions readable in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: figure-text
---

::title::

# Names refer to values

::default::

`age = 20` assigns a value. `age = 21` reassigns the name.

<div class="takeaway">The arrow is a teaching metaphor. A Python name refers to an object; it is not a fixed physical container.</div>

::figure::

<Variable3D/>

<!--
Explain names refer to values in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Change the person, change the program

::default::

<PythonChallenge :instruction='"Change name to Sam and age to 21. Display both values."' :code='"name = \"Alice\"\nage = 20\nprint(name)\nprint(age)"' :solution='"name = \"Sam\"\nage = 21\nprint(name)\nprint(age)"' :expected='"Sam\n21"' :hints='["Edit only the two values first.", "Keep quotes around the name, but not the age."]' :kind='"variable"' />

<!--
Explain change the person, change the program in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->
