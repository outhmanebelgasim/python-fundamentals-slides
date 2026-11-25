---
layout: chapter
chapter: "07"
title: "FUNCTIONS"
subtitle: "Name a useful task. Use it again."
---

<!--
Pause here. Introduce the chapter motivation: Name a useful task. Use it again. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: comparison
---

::title::

# Define once. Call when you need it.

::default::

```python
def greet():
    print("Hello!")

greet()
greet()
```

**def** defines a function. Calling `greet()` runs its body.

::media::

Now make it personal:

```python
def greet(name):
    print("Hello", name)

greet("Alice")
```

<!--
Explain define once. call when you need it. in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: figure-text
---

::title::

# Arguments in. A return value out.

::default::

**Parameters** are names in the definition: `a`, `b`.

**Arguments** are values supplied in a call: `3`, `5`.

::figure::

<FunctionMachine/>

<!--
Step through the function machine. A call binds arguments 3 and 5 to parameters a and b. The function adds those values, then return sends 8 back to the caller. Unlike print, return does not display the value by itself. A function without explicit return produces None.
-->

---
layout: playground
---

::title::

# Write a function that returns a result

::default::

<PythonChallenge :instruction='"Complete add(a, b) so the program prints 8."' :code='"def add(a, b):\n    # Replace the next line\n    return 0\n\nresult = add(5, 3)\nprint(result)"' :solution='"def add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)"' :expected='"8"' :hints='["Use the parameter names inside the function.", "return a + b sends the sum back."]' :kind='"function"' />

<!--
Explain write a function that returns a result in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# print shows. return gives back.

::default::

<PythonPlayground :code='"def show_sum(a, b):\n    print(a + b)\n\ndef add(a, b):\n    return a + b\n\nprint(show_sum(5, 3))\nprint(add(5, 3) * 2)"' :title='"Display versus reuse"' :sample-output='"8\nNone\n16"' :editor-height='"140px"' :console-height='"80px"' />

<p class="small">A function with no explicit <code>return</code> returns <code>None</code>: no result value was supplied.</p>

<!--
Explain print shows. return gives back. in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->
