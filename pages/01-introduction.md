---
layout: text
---

::title::

# Give a computer clear instructions

::default::

<p class="lead">Programming means writing instructions that a computer can follow.</p>

<v-clicks>

- A goal: calculate the cost of your shopping.
- Instructions: add the prices, then display the total.
- A program: those instructions written in a language.

</v-clicks>

<div class="takeaway">Python is a programming language: a precise way to express your ideas.</div>

<!--
Use a recipe analogy: a cook follows steps, but a computer needs explicit instructions. Ask: can “make dinner” be executed without more details? Expected: no. A program can calculate, transform information, or automate repeated tasks. Python syntax gives those instructions a precise form.
-->

---
layout: media-text
---

::title::

# One language. Many possibilities.

::default::

Python reads clearly, has a large community, and provides tools for many kinds of work.

**You can start with one line.**

You do not need to understand these fields yet. Today we learn the foundations they share.

::media::

<div class="domain-row"><img src="/logos/django.svg" alt="Django logo"/><div>Web development<small>Respond to requests and build services</small></div></div>
<div class="domain-row"><img src="/logos/pytorch.svg" alt="PyTorch logo"/><div>Artificial intelligence<small>Learn patterns from examples</small></div></div>
<div class="domain-row"><img src="/logos/pandas.svg" alt="pandas logo"/><div>Data science<small>Explore tables and answer questions</small></div></div>
<div class="domain-row"><i class="i-lucide-workflow text-3xl"/><div>Automation<small>Repeat everyday tasks reliably</small></div></div>

<!--
Explain one language. many possibilities. in everyday language. Ask the audience to predict the example before revealing or running it. Give time for a response and discuss why it happens. Watch for confusion about the new vocabulary. Connect this idea to the next example.
-->

---
layout: figure-text
---

::title::

# From an idea to a result

::default::

An **interpreter** runs Python instructions. Here, Python runs inside your browser.

::figure::

<ExecutionFlow/>

<!--
Step through the four stages. Human idea: show a greeting. Python instruction: print with text in quotes. The interpreter understands Python and executes it; the display is the result. WebAssembly lets the browser host a real Python interpreter. No Python server is involved.
-->

---
layout: playground
---

::title::

# Your first line of Python

::default::

<PythonPlayground :code='"print(\"Hello, World!\")"' :title='"Hello, Python"' :sample-output='"Hello, World!"' />

<div class="takeaway"><code>print()</code> displays a value. Quotes mark text. Parentheses hold what we pass in.</div>

<!--
Ask what will appear. Expected: Hello, World! Click Run and wait for the initial runtime download from local files. Edit World to the audience’s name and run again. Quotes are Python syntax; they are not printed. Ctrl or Command Enter runs the code while the editor has focus.
-->
