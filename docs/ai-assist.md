# AI-Assisted Genealogy Tools

This document introduces calm, education-only AI assistance for the four core tasks every family historian faces: building source citations, correlating conflicting evidence, framing research questions, and drafting reports. The AI acts as a helpful friend — never a replacement for your own judgment, and never medical or legal advice. All outputs must be checked against genealogy standards (Board for Certification of Genealogists, Genealogical Proof Standard) before you rely on them.

> **Education only.** These prompts are designed for local use with free AI models running on your own machine. Do not share personal data about living persons. Do not use AI outputs as final citations without independent verification.

## How to use these prompts

1. Copy a prompt into your preferred local AI interface (e.g., `ollama`, `text-generation-webui`, Open WebUI, `gpt-local`, etc.).
2. Replace the bracketed fields with your actual data.
3. Review every AI output. If something looks wrong, discard it and try again with a revised prompt.
4. Record the AI’s suggestion in your research log or citation template, but always verify the underlying record yourself.

---

## AI-Assisted Source Citation Building

### Prompt 1: Turn a raw record into a proper citation

Copy this prompt into your AI interface:

```
I found a genealogy record. Please format it as a standard genealogy citation following these rules:
- Include who, what, when, where, and how.
- Use the format: [Role] [Event] [Date] [Place]. Source: [Source Title], [Repository or URL].
- Do not hallucinate dates or locations. If information is missing, write "unknown" and note why.
- Check the citation against the Board for Certification of Genealogists (BCG) style guidelines.
- Output the citation in plain text, one line only.

Record details:
- Person: [NAME]
- Event type: [e.g., birth, marriage, death]
- Date: [DATE AS SHOWN ON RECORD, OR "unknown"]
- Place: [PLACE AS SHOWN ON RECORD, OR "unknown"]
- Source title: [e.g., "1900 U.S. Federal Census," "Cook County Death Certificate," "Ancestry.com Birth Record"]
- Repository or URL: [WEBSITE NAME OR FULL URL]

Now generate the citation.
```

### Prompt 2: Check an existing citation for completeness

```
I have this citation for a genealogy record. Please check it for completeness against the BCG style checklist:
- Does it include the informant, the source type, and the repository?
- Is the date in day-month-year order if known?
- Is the place formatted consistently (city, county, state/province, country)?
- Are there any missing fields?

Citation to check:
[PASTE THE CITATION]

Return: (1) any missing fields, (2) suggested rewrite, (3) a brief note on whether it meets BCG minimum standards.
```

### Printable citation prompt card

Cut this into a small card and keep it with your research materials:

```
────────────────────────────────────────
Citation building prompt:
Who (person) | What (event) | When (date) | Where (place) | Source (title + repo/URL)

Fill blanks. AI output → verify → save in research log.
────────────────────────────────────────
```

---

## AI-Assisted Evidence Correlation

### Prompt 3: Compare two conflicting records

```
I have two records that describe the same person but give different information. Please help me compare them.

Record A:
- Source: [TITLE, REPOSITORY, URL]
- Date: [DATE]
- Place: [PLACE]
- Notes: [ANY OTHER DETAILS FROM THE RECORD]

Record B:
- Source: [TITLE, REPOSITORY, URL]
- Date: [DATE]
- Place: [PLACE]
- Notes: [ANY OTHER DETAILS FROM THE RECORD]

Person: [NAME]

For each record, tell me:
1. What specific piece of information differs?
2. Which source is likely more reliable based on the type of record (e.g., original birth certificate vs. census taken years later)?
3. What additional evidence would help resolve the conflict?

Remember: I will verify any conclusion against the original documents. Output in plain text.
```

### Prompt 4: Build a simple evidence table

```
Create a plain-text evidence table for the person named [NAME] based on the records below. Use three columns: Source, Date/Info, Reliability (Original/Derived/Secondary). Do not include any analysis or conclusions — just the table. If a field is unknown, write "unknown".

Record 1: [DETAILS]
Record 2: [DETAILS]
Record 3: [DETAILS]
```

---

## AI-Assisted Research Question Framing

### Prompt 5: Turn a vague family story into a research question

```
My family always said that [ANCESTOR'S NAME] was born in [PLACE] around [YEAR], but I'm not sure. Help me turn this into a focused research question.

Family story: [WHAT YOU HEARD OR RECALL]

What I already know:
- Approximate birth year: [YEAR OR RANGE]
- Approximate birth place: [CITY/TOWN OR REGION]
- Any known siblings: [NAMES IF KNOWN]

Please give me 3 research questions, each:
- Phrased as a question (not a statement)
- Focused on one specific fact (birth date, birth place, parentage, etc.)
- Worded so a genealogy AI or a person can search for it easily

Example format: "Was [NAME] born in [PLACE] in [YEAR]?"

Return the 3 questions only, one per line.
```

### Prompt 6: Prioritize research questions by likelihood of finding an answer

```
I have these research questions about [ANCESTOR'S NAME]:
[LIST THE QUESTIONS FROM PROMPT 5]

Please rank them from easiest to most difficult to answer with the records typically available on free genealogy sites (Ancestry.com free tier, FamilySearch.org, FindAGrave, GEDmatch). Rank 1 = easiest, 3 = most difficult.

For each rank, give a one-sentence reason referencing the type of record most likely to contain the answer (e.g., "census", "death certificate", "marriage license").

Return in plain text, one line per ranked question.
```

---

## AI-Assisted Report Drafting

### Prompt 7: Draft a research summary paragraph

```
I am writing a short research summary about [ANCESTOR'S NAME] for a family newsletter. Please draft a single paragraph (4-6 sentences) that:
- States what is known with confidence (cite at least one source).
- Mentions one area that still needs research.
- Is written in calm, plain English (no jargon).
- Does not speculate beyond the evidence.

Known facts:
- Born: [DATE/PLACE] [SOURCE]
- Died: [DATE/PLACE] [SOURCE]
- Marriage: [DATE/PLACE] [SOURCE]

Other notes: [ANYTHING ELSE RELEVANT]

Return only the paragraph. Do not add a heading or analysis.
```

### Prompt 8: Outline a proof argument (for personal records only)

```
I am working on a proof argument for [ANCESTOR'S NAME] to show that [SPECIFIC CONCLUSION, E.G., "John Smith born 1820 in County X"]. Please give me a minimal outline with these headings only (do not write the content yet):

1. Statement of the conclusion
2. Summary of all relevant evidence (list sources only)
3. Analysis of each piece of evidence (how it supports or contradicts the conclusion)
4. Resolution of any conflicts (cite which source is preferred and why)
5. Summary statement (restate the conclusion in light of the evidence)

Return only the outline headings, one per line. Do not write the content under each heading.
```

---

## Safety and Ethics Reminders

- These prompts are for education only. The AI does not know your family, your records, or your research goals. You must verify everything.
- Never share living persons' personal data with any AI system unless you are certain the system has strong privacy guarantees.
- AI outputs can be confidently wrong. Always cross-check with the original document.
- If you are under 18, ask a parent or guardian before using AI tools.
- These prompts do not replace formal genealogy education. Consider taking a course from a recognized genealogical institute if you want professional-level training.

---

## Printable AI prompt quick-reference sheet

Cut this into a small card for your research kit:

```
────────────────────────────────────────
Citation building          → Prompt 1 & 2
Evidence comparison        → Prompt 3 & 4
Research question framing  → Prompt 5 & 6
Report drafting            → Prompt 7 & 8

Always verify AI output against the original document.
────────────────────────────────────────
```

---

## Links to other documents

- [Getting Started](getting-started.md) — first steps and calm sequence.
- [Citation Templates](citation-templates.md) — printable source templates.
- [Research Logs and DNA Match Tracker](research-logs-and-dna.md) — how to keep a research log and track DNA matches.
- [Project README](../README.md) — usage commands and credits.
- [Static HTML site](../site/index.html) — view the manual in a browser.