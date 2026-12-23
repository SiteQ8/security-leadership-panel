# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Security Leadership Control Panel

<!-- film -->
![Ten seconds of the panel: three things that need a decision, the figure behind the first, and the patching window added to the plan](docs/about/flow.gif)

What is done, what is late and what needs a decision today.

**[Open it](https://siteq8.github.io/security-leadership-panel/)** | [How it works](https://siteq8.github.io/security-leadership-panel/about/) | [بالعربية](#بالعربية)
<!-- /film -->

One page for whoever leads security. The things that need a decision from management come first. Behind them stand the six functions of NIST CSF 2.0 against their targets, and the metrics, incidents, vendors and initiatives.

The figures are samples for a fictional company, Example Holding.

## What is on it

| Tab | What it holds |
| --- | --- |
| Overview | What needs a decision, the six functions against their targets, the initiatives under way and every metric that is behind |
| Frameworks | Percent in place, tier today and tier wanted for each function of CSF 2.0, and percent in place for the 18 CIS Controls 8.1 |
| Metrics | Five metrics for the board and five for operations, each beside its target |
| Incidents | A table with a search box, and a form that adds an incident to it |
| Vendors | Vendors sorted by risk, and a form that adds an assessment |
| Planning | Initiatives by quarter, and a form that adds one |

What you add through the forms stays in your browser until you press "Remove what I added". "Export as CSV" downloads every figure, with what you added.

## Show your own figures

1. Copy the `docs` folder.
2. Edit `docs/data.js`. The comment at its top explains the fields.
3. Open `docs/index.html` in a browser. It needs no server and no installation.

The page has no sign-in. If the figures are real, keep your copy on an internal server.

## Limits

- The panel shows the numbers you give it. It reads nothing from your systems and checks nothing.
- The percentage for the whole framework is the plain average of the six functions.
- Additions are kept in one browser, so two people do not see each other's.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 21 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), says what a head of security brings to the board: risk against appetite, the few metrics that matter and what is owed to the regulator. The panel puts these on one page and begins with what has to be decided.

Security Leadership Control Panel is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
ما أنجز وما تأخر وما يحتاج إلى قرارك اليوم.

**[افتحها](https://siteq8.github.io/security-leadership-panel/)** | [شرحها](https://siteq8.github.io/security-leadership-panel/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في آخر فصل الحوكمة من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) تمرين يطلب منك تقريرا من صفحة واحدة لمجلس الإدارة، فيه خمسة مؤشرات وأهم ثلاثة مخاطر وما يحتاج إلى قرار، وهذه اللوحة إجابة من إجاباته.

&rlm;Security Leadership Control Panel من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
