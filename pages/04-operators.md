---
layout: chapter
chapter: "04"
title: "OPERATORS"
subtitle: "Calculate, compare, and talk to your program."
---

<!--
Pause here. Introduce the chapter motivation: Calculate, compare, and talk to your program. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: media-text
---

::title::

# Expressions produce values

::default::

```python
print(10 + 5)   # 15: addition
print(10 - 5)   # 5: subtraction
print(10 * 5)   # 50: multiplication
print(10 / 5)   # 2.0: division
```

::media::

<OperatorMachine/>

<!--
Explain expressions produce values in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Division has more than one question

::default::

<PythonPlayground :code='"print(17 // 5)  # whole groups: 3\nprint(17 % 5)   # remainder: 2\nprint(2 ** 3)   # 2 to the power of 3: 8"' :title='"Groups, leftovers, powers"' :sample-output='"3\n2\n8"' />

Think of sharing 17 sweets among groups of 5.

<p class="small">For positive numbers, <code>//</code> counts whole groups. More generally it rounds division down. Parentheses control the order: <code>(2 + 3) * 4</code>.</p>

<!--
Explain division has more than one question in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: text
---

::title::

# Comparisons ask yes-or-no questions

::default::

```python
age = 18
print(age >= 18)        # True
print(age == 20)        # False
print(age != 20)        # True
print(age >= 18 and age < 25)  # True
```

`<`, `>`, `<=`, `>=` compare values. `==` tests equality; `=` assigns.

**and** needs both conditions. **or** needs at least one. **not** reverses a Boolean.

<!--
Ask whether age = 18 is a question. Expected: no, assignment. age == 18 is a question. Show that True and False have capital initial letters. Ask whether an 18-year-old qualifies for age >= 18 and age < 25. Explain or using two possible discount conditions and not using not is_closed.
-->

---
layout: playground
---

::title::

# A calculator that listens

::default::

<PythonPlayground :code='"a = float(input(\"First number: \"))\nb = float(input(\"Second number: \"))\nprint(\"Result:\", a + b)"' :title='"Your calculator"' :sample-output='"First number: \nSecond number: \nResult: 12.0"' :inputs='"7\n5"' />

<p class="small"><code>input()</code> returns text. <code>float()</code> converts numeric text into a number. <code>print()</code> can display several values separated by commas.</p>

<!--
Run with live prompts: enter 7, then 5; expect Result: 12.0. If the server lacks cross-origin isolation, open input settings, uncheck interactive prompts, and use two predefined lines. Ask what happens with hello instead of digits. Explain the resulting ValueError without advanced exception handling.
-->
