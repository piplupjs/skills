---
title: Use Values That Really Happen
impact: CRITICAL
impactDescription: nobody can dismiss the finding with "that never happens"
tags: data, fixtures, text, i18n
---

## Use Values That Really Happen

**Impact: CRITICAL (nobody can dismiss the finding with "that never happens")**

Each test value is either something a real person could enter, or the exact limit in the schema, column, or API contract. A 5,000-character name proves nothing.

| Field | Try |
|-------|-----|
| Name | Long and hyphenated; two letters; one word; Arabic; starting with an emoji |
| Email, URL, ID | 60 characters with no place to break |
| Title | Four lines of real words; one long German compound |
| Money, counts | 0, 1, 1,284,300, negative, many decimals |
| Dates | Just now, last year, the future, another time zone |
| Image | Missing, 404, very wide, very tall, transparent |
| Status, labels | The longest enum value; text 40% longer, as when translated |
| Rich text | `<b>`, `&amp;`, and `**bold**` as typed by a user |

Spread the problems over the first few rows, as real data does, instead of putting all of them in row one.

If the form allows 50 characters and the database 255, test 255: an import or the API will produce it.
