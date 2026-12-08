---
name: whatsapp-reply
description: >
  Draft any message meant for WhatsApp (for example a reply to Abhijit) using
  WhatsApp's own formatting, not standard markdown. Use whenever the user asks
  to draft, update or reply with a message for WhatsApp, or to convert an
  existing draft to WhatsApp format. Not for emails, wiki pages or GitHub
  comments, which keep normal markdown.
---

# whatsapp-reply

Copied from the user's other project's skill of the same name (4-5 Dec 2026),
with that project's people, group chats and draft folders removed.

WhatsApp does not render standard markdown. Write the message body in
WhatsApp's formats so the user can paste it with nothing to fix by hand.
Claude drafts only; nothing is sent.

## Formatting rules (message body only)

| Want | WhatsApp syntax | Do not use |
|---|---|---|
| Bold | `*text*` (single asterisks, no space inside) | `**text**` |
| Italic | `_text_` | `*text*` for italic |
| Strikethrough | `~text~` | `~~text~~` |
| Inline code | `` `text` `` | |
| Code block | three backticks before and after | indented blocks |
| Bulleted list | `- item` or `* item` at line start | `•` pasted by hand, nested lists |
| Numbered list | `1. item` | |
| Quote | `> text` at line start | |

These do **not** render in WhatsApp, so avoid them:
- Headings (`#`, `##`). Use a bold line instead: `*The idea*`.
- Markdown links `[text](url)`. Write the bare URL; WhatsApp links it.
- Tables, horizontal rules (`---`), HTML, footnotes.
- Bold or italic across a line break; keep each pair on one line.
- Bold inside a word or with spaces next to the markers (`* text *` shows the asterisks).

## Style for chat

- Short paragraphs, a blank line between them. Messages are read on a phone.
- A single newline is lost when a draft is copied from the rendered chat. Put a
  blank line after every bold heading line, and a blank line between the end of
  a list and the paragraph that follows. Never rely on a single newline to
  separate two different things.
- In chat, show the message body in one fenced code block, so a copy keeps
  every newline.
- Open with the answer or thanks, not a title.
- Plain wording in the user's voice; no headings, no "Summary:" blocks.
- Do not mention files, wiki pages or paths the recipient cannot open. Paste
  the substance instead, or leave it out.
- Emoji only if the user uses them.

## Concise mode (default for status and hand-off messages)

- First line is the result or the ask. No preamble.
- One job per message. A second job is a second message.
- At most 8 lines. Anything longer goes in an attached file or waits until asked.
- Link: bare URL.
- Asks as a numbered list, one sentence each. Add a reason only when it changes
  what the person does.
- End with the one instruction the reader must follow, or nothing.
- Caveats and known limits: leave out unless the reader could act wrongly
  without them.
- Never point to a note or file the reader cannot open; say what it said.

Long technical replies are exempt, but split them by job.

## Project rules that still apply

- Never put PAN, agent or planner codes, folio numbers or other identifiers in
  a draft (see the private-identifiers note in memory); say "the code on the
  letter" instead.
- A message about regulated content must not read as investment advice.

## Converting an existing draft

1. Read the draft.
2. `**x**` becomes `*x*`; `#` headings become a `*bold*` line;
   `[text](url)` becomes `text: url` (or drop the link); tables become short
   lists; remove `---` rules; keep `-` bullets and `1.` lists.
3. Re-read for stray `**`, `#`, `[`, `](` and `|`, and for paths the recipient
   cannot open.
4. Tell the user what changed in one or two lines. Do not rewrite the wording.

## Check before handing over

Search the body for `**`, `^#`, `](`, `~~` and `---`. Any hit is a bug.
Also check line breaks: no bold heading line is directly followed by text, and
no list item is directly followed by a non-list line.
