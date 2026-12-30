# Trainer notes

## The day before Day 1

- Fresh clone on your own laptop, then `npm install`, `npm run check`, `npm test`.
- Ask students to send the output of `npm run check`. Fix setup problems before class, not in it.
- Zoom the editor and browser so a phone screen can read them.

## During class

- Demo in UI mode (`npm run ui`): students see each step and the page at that moment.
- Code along in small pieces; run after every change.
- When someone is stuck for more than 3 minutes, note it, move on, help in the break or chat.
- The agendas are planned times, not yet tried in a live class. Write down where you ran over.

## Common mistakes and the question to ask

| Mistake | Ask |
|---|---|
| Missing `await` | "Which line returns a promise?" |
| `strict mode violation` | "How many elements match? How would you point at one?" |
| `waitForTimeout(3000)` | "What are you really waiting for? Can you assert it?" |
| Exact counts with a shared login | "Who else is using this account?" |
| CI red, local green | "Did you commit the lock file? What does the trace show?" |

## Why the exercises fail at first

Day 1 and 2: steps or code are missing. Day 3: each test has a real flakiness bug
(a one-time `count()`, and one account shared by two tests).
