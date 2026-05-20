1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
Answer: getElementById()
                1. Uses ID to select the element.
                2. Returns one element.
        getElementsByClassName()
                1.Uses Class to select the elements.
                2.Returns multiple elements.
        querySelector()
                1.Selects the first matching element.
                2.Uses CSS selector.
        querySelectorAll()
                1.Selects all matching elements.
                2.Returns multiple elements.

2. How do you **create and insert a new element into the DOM**?

Answer: Using createElement() we create the element and insert using appendChild().
  Example: const div = document.createElement("div");
          div.innerText = "Hello";
          document.body.appendChild(div);

3. What is **Event Bubbling** and how does it work?
Answer: Event Bubbling means an event triggered at child element and bubbles upward to the parent element.
Example:First, trigger button event,
Then triggers div event.
This mechanism is known as Event Bubbling.
4. What is **Event Delegation** in JavaScript? Why is it useful?
Answer: In JavaScript, attaching listeners to the parent element instead of many child elements called Event delegation.
It is better because:
  1.Less code is required.
  2.Better performance.
  3.It works well with dynamic elements.

5. What is the difference between **preventDefault() and stopPropagation()** methods?
Answer: preventDefault() Stops browser's default behavior.
        stopPropagation() Stops the event propagation.