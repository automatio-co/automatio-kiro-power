---
name: research-before-code
description: Look up the current documentation, changelog or a known issue on the web before writing code that depends on it. Use for a library upgrade, an unfamiliar API or an error message the workspace does not explain.
---

# Research before code

1. Read the version the project uses from its manifest or lock file. The answer often depends on it.
2. Call `web_search` with the package name, the version and the exact symbol or error text. Leave out names, paths and values that belong to the project.
3. From the results choose the official documentation, the changelog or the issue in the project's own repository. Open it with `web_read_url`. If the address is already known, skip the search.
4. If the page does not answer the question, read one more source. After three pages without an answer, say what was found and what is still open.
5. Write the code for the version in the project. In the reply give the address of each page used, and say when a page describes another version.

Do not state a detail that none of the pages contains. When two pages disagree, name both.
