---
layout: chapter
chapter: "06"
title: "COLLECTIONS"
subtitle: "Keep related values together, in order or by name."
---

<!--
Pause here. Introduce the chapter motivation: Keep related values together, in order or by name. Ask what the audience already expects, and reassure them that we will proceed one instruction at a time.
-->

---
layout: figure-text
---

::title::

# A list is an ordered collection

::default::

`fruits = ["apple", "banana", "orange"]`

`fruits[0]` is the first item: index 0 means **zero steps from the start**.

::figure::

<ListVisualization/>

<!--
Explain a list is an ordered collection in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# Read it. Change it. Loop through it.

::default::

<PythonPlayground :code='"fruits = [\"apple\", \"banana\", \"orange\"]\nprint(fruits[0])\nfruits[1] = \"pear\"\nfruits.append(\"mango\")\nfruits.remove(\"orange\")\nprint(len(fruits))\nfor fruit in fruits:\n    print(fruit)"' :title='"Your shopping list"' :sample-output='"apple\n3\napple\npear\nmango"' :editor-height='"220px"' :console-height='"80px"' />

<p class="small">Square brackets create a list or access an index. <code>len()</code> counts items. A dot accesses a list operation such as <code>append()</code>.</p>

<!--
Explain read it. change it. loop through it. in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: playground
---

::title::

# A dictionary looks up values by key

::default::

<PythonPlayground :code='"student = {\n    \"name\": \"Alice\",\n    \"age\": 20\n}\nprint(student[\"name\"])"' :title='"Labels instead of positions"' :sample-output='"Alice"' />

Curly braces hold **key: value** pairs.

A list answers “which position?” A dictionary answers “which label?”

<!--
Explain a dictionary looks up values by key in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->
