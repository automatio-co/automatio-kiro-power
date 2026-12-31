---
name: hand-over-a-task
description: Give a longer piece of research or work on the web to the user's Automatio agent and bring the result back. Use when it needs many pages or several minutes, for example comparing vendors or collecting a table of facts.
---

# Hand over a task

1. Check that `run_task` is available. It is there only when the user ticked it at sign-in.
2. Write the task so that it stands alone: the goal, the names and addresses, what to leave out and the form of the result ("a table with name, price per month and source link"). The agent does not see this workspace. Do not send source code, keys or customer data.
3. Show the user the text and wait for a yes. The task uses credits, and the agent can work in apps the user has connected to Automatio.
4. Call `run_task`. It returns a `jobId`.
5. Call `get_task` with that `jobId`. Each call waits up to about 40 seconds. Go on with other work between calls when there is some.
6. When it is finished, save the result where the user wants it and keep the source links.

To ask a follow-up question, call `run_task` again with the same `jobId`. To find an earlier task, use `list_tasks`.
