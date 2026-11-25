---
layout: chapter
chapter: "03"
title: "DATA TYPES"
subtitle: "Numbers, text, and decisions have different jobs."
---

<!--
Pause here. Introduce the chapter motivation: Numbers, text, and decisions have different jobs. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: figure-text
---

::title::

# Four useful kinds of value

::default::

A **type** describes what kind of value you have and which operations make sense.

::figure::

<DataTypes3D/>

<!--
Explain four useful kinds of value in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Inspect a value. Convert a value.

::default::

<PythonPlayground :code='"age = 20\nprice = 12.5\nname = \"Alice\"\nis_student = True\nprint(type(age), type(name))\nnumber = int(\"25\")\nprint(number + 5)"' :title='"Meet type() and int()"' :sample-output='"<class &#39;int&#39;> <class &#39;str&#39;>\n30"' :editor-height='"155px"' />

<p class="small">Python is dynamically typed: a name can later refer to a different type. The values themselves still have types.</p>

<!--
Explain inspect a value. convert a value. in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Debug: text is not a number

::default::

<PythonChallenge :instruction='"Fix the program so it prints 30."' :code='"number = \"25\"\nprint(number + 5)"' :solution='"number = int(\"25\")\nprint(number + 5)"' :expected='"30"' :hints='["\"25\" is text; 5 is an integer.", "Convert the text using int()."]' :kind='"debug"' />

<!--
Run the starter first. Expect TypeError: text and integer cannot be added. Explain that an error is useful feedback. Ask how to turn digit text into a whole number. int converts suitable text; int("hello") raises ValueError. Do not imply all text can be converted.
-->
