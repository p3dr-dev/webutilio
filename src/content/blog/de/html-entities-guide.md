---
lang: de
title: "HTML-Entities: Wann man & < > maskiert und warum das XSS verhindert"
description: "Was HTML-Entities sind, der Unterschied zwischen benannten und numerischen, wann Text maskiert werden muss und wie man sicher dekodiert – im Browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["html", "sicherheit", "xss", "entwickler"]
---

## Was sind HTML-Entities?

In HTML haben manche Zeichen eine eigene Bedeutung. Um sie als Text anzuzeigen, nutzt man eine **Entity**: einen Code, der mit `&` beginnt und mit `;` endet.

| Zeichen | Entity | Zweck |
|---------|--------|-------|
| `&` | `&amp;` | Beginn einer Entity |
| `<` | `&lt;` | Beginn eines Tags |
| `>` | `&gt;` | Ende eines Tags |
| `"` | `&quot;` | Attribute |
| `'` | `&#39;` | Attribute |

Es gibt auch benannte Entities für Umlaute und Symbole (`&eacute;` = é, `&copy;` = ©) und numerische (`&#233;` = é, `&#x1F600;` = 😀).

## Warum maskieren? Der XSS-Fall

Angenommen, die Seite baut:

```html
<p>Hallo, {benutzername}</p>
```

Kommt `benutzername` unbehandelt aus einem Formular und jemand tippt `<script>cookiesStehlen()</script>`, führt der Browser den Code aus. Das ist **Cross-Site-Scripting (XSS)**.

Nach dem Maskieren erhält der Browser `&lt;script&gt;...` und zeigt den Text wörtlich an, statt ihn auszuführen. Die Regel ist einfach: **immer maskieren, wenn nicht vertrauenswürdiger Inhalt in HTML eingefügt wird**.

## Wo maskieren

- Text zwischen Tags: `& < >`
- Attributwerte in Anführungszeichen: zusätzlich `" ' `
- In `<script>`, CSS oder URL-Attributen: HTML-Entities **reichen nicht**; jeder Kontext braucht sein eigenes Escaping.

## Benannt oder numerisch?

- **Benannt** (`&amp;`) ist lesbar, aber der Satz variiert.
- **Numerisch** (`&#233;`) funktioniert für jedes Unicode-Zeichen und braucht keine Tabelle.

## Sicher dekodieren

Das [HTML-Entities-Werkzeug](../../werkzeuge/html-entities/) maskiert die fünf Sonderzeichen, wandelt Umlaute in numerische Entities um und dekodiert Text zurück. Das Dekodieren nutzt ein isoliertes Textfeld – der Browser löst die Entities als Text auf, ohne Markup auszuführen.
