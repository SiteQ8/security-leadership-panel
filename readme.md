<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Security Leadership Control Panel">
  </picture>
</p>
<!-- /logo -->

# Security Leadership Control Panel

One page for whoever leads security. It shows how far each function of NIST CSF 2.0 has come against its target, what needs a decision from management, and the metrics, incidents, vendors and initiatives behind it.

[Open the panel](https://siteq8.github.io/security-leadership-panel/)

![The overview: six sliders for the functions of NIST CSF 2.0 and the overall risk](docs/about/shot-en.webp)

The figures are samples for a fictional company, Example Holding. They only show how the panel works.

## What is on it

| Tab | What it holds |
| --- | --- |
| Overview | Overall risk, the six functions against their targets, what needs a decision, the initiatives under way and every metric that is behind |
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Security Leadership Control Panel is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The panel keeps the functions of NIST CSF and the CIS Controls in one data file. A change there is a change in the pages of the book on measuring a security program. It adds:

- A table of suppliers sorted by risk, with the date each one was last reviewed (chapter 17, Financial Services Security)
- Ten measures with their targets, half for the board and half for the operations team (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- A first page for the board: where each function stands against its target, and what needs a decision (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/security-leadership-panel/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

لوحة متابعة لمن يقود أمن المعلومات، تضع المنجز بجانب المستهدف، وتبدأ بما يحتاج إلى قرار من الإدارة.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

تقرأ اللوحة وظائف NIST CSF وضوابط CIS من ملف بيانات واحد، وما يتغير فيه يتغير في صفحات الكتاب عن قياس برنامج أمن المعلومات.

- جدول للموردين مرتب بدرجة الخطر وفيه تاريخ آخر مراجعة لكل منهم (الفصل 3، إدارة المخاطر)
- صفحة أولى تعرض على المجلس، فيها موضع كل وظيفة من هدفها وما يحتاج إلى قرار (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- عشرة مؤشرات بأهدافها، نصفها للمجلس ونصفها لفريق العمليات (الفصل 14، مراقبة الأمن والعمليات الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/security-leadership-panel/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
