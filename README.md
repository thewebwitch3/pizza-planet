<!--
File: README.md
Document Title: Pizza Planet
Author: Alysha Pursley
Date: August 2026
Last Updated: December 2026
-->

<div align="center">

<img src="./public/pizza-planet-logo.png" alt="Pizza Planet Logo" width="512px" height="auto">

<h1>Pizza Planet: A Pizza Ordering Chatbot Demo 🍕</h1>

<p>
  <a href="https://github.com/thewebwitch3/pizza-planet/stargazers"><img src="https://img.shields.io/github/stars/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Stars" alt="Stars"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet/forks"><img src="https://img.shields.io/github/forks/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Forks" alt="Forks"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet/issues"><img src="https://img.shields.io/github/issues/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Issues" alt="Issues"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet/commits"><img src="https://img.shields.io/github/last-commit/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Last%20Commit" alt="Last Commit"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet"><img src="https://img.shields.io/github/repo-size/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Repo%20Size" alt="Repo Size"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet"><img src="https://img.shields.io/github/languages/top/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Top%20Language" alt="Top Language"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet"><img src="https://img.shields.io/github/languages/count/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Languages" alt="Languages"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet/graphs/contributors"><img src="https://img.shields.io/github/contributors/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Contributors" alt="Contributors"></a>
  <a href="https://github.com/thewebwitch3/pizza-planet/graphs/commit-activity"><img src="https://img.shields.io/github/commit-activity/m/thewebwitch3/pizza-planet?style=for-the-badge&amp;label=Monthly%20Commits" alt="Monthly Commits"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&amp;logo=css3&amp;logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&amp;logo=python&amp;logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white" alt="GitHub Actions">
</p>

<p><strong>A conversational pizza-ordering application that guides customers through an order one decision at a time while maintaining a live receipt with pizzas, quantities, tax, delivery fees, payment choices, tips, and the final total.</strong></p>

<p><a href="https://thewebwitch3.github.io/pizza-planet/">Open the live project</a> · <a href="https://github.com/thewebwitch3/pizza-planet">View the repository</a> · <a href="https://github.com/thewebwitch3/pizza-planet/issues/new/choose">Report an issue or request an addition</a></p>

</div>

---

## Table of Contents 📖
*   [Project Overview 🔎](#project-overview)
    *   [Purpose 🎯](#purpose)
    *   [Design Style and Inspiration 🎨](#design-style-and-inspiration)
    *   [Main Color Palette 🌈](#main-color-palette)
    *   [Preview Screenshots 🖼️](#preview-screenshots)
*   [Key Features ✨](#key-features)
*   [Tech Stack 🛠️](#tech-stack)
*   [Live Demo 🚀](#live-demo)
*   [Installation 📦](#installation)
    *   [Local Use 💻](#local-use)
    *   [GitHub Pages Deployment 🌐](#github-pages-deployment)
    *   [Original Python Version 🐍](#original-python-version)
*   [Usage 🧭](#usage)
*   [Project Structure 🗂️](#project-structure)
    *   [Pages Included 📄](#pages-included)
    *   [Core Files and Architecture 🧩](#core-files-and-architecture)
    *   [File and Folder Structure 🌳](#file-and-folder-structure)
*   [Ordering Model 🧮](#ordering-model)
*   [Customization Guide 🎨](#customization-guide)
*   [Accessibility and Browser Compatibility ♿](#accessibility-and-browser-compatibility)
*   [Repository Relationship 🔗](#repository-relationship)
*   [Project Scope and Limitations 📌](#project-scope-and-limitations)
*   [Possible Future Enhancements 💡](#possible-future-enhancements)
*   [Contributing 🤝](#contributing)
    *   [Reporting Issues 🐛](#reporting-issues)
    *   [Requesting Additions 📝](#requesting-additions)
*   [License 📜](#license)
*   [Important Links 🔗](#important-links)
*   [Attribution ℹ️️](#attribution)

---

<a id="project-overview"></a>

<details open>
<summary><h2><strong>Project Overview 🔎</strong></h2></summary>

**Pizza Planet** is a browser-based ordering application that replaces a long pizza-order form with a guided conversation. The customer answers one question at a time, while the application records each response, validates it, updates the order state, recalculates totals, and reflects the result immediately in a receipt panel beside the chat.

The ordering workflow is complete enough to behave like a small restaurant checkout rather than a scripted demo. A customer can choose pizza size, toppings, crust, quantity, add multiple different pizzas, select carryout or delivery, choose cash or card, enter demo card information, and optionally add a driver tip for delivery. The receipt keeps the customer name, fulfillment method, payment method, itemized pizzas, subtotal, tax, delivery fee, tip, and total visible throughout the process.

The current website also includes separate Menu, Our Story, and Visit pages, plus a branded 404 page. These present the fictional restaurant’s menu, history, and contact information. The repository also preserves my original CIS110 console-based Python chatbot in [`original/`](./original/), along with its Visual Studio solution and Python project file. The modern browser application expands that original conversational model without requiring Python at runtime.

</details>

---

<a id="purpose"></a>

<details open>
<summary><h3><strong>Purpose 🎯</strong></h3></summary>

I built this pizza ordering chatbot to make a multi-step ordering process easier to follow without forcing the customer to interpret a dense form all at once. Pizza ordering contains several dependent decisions: the selected size changes price, quantity changes line totals, delivery changes the final fee and whether a driver tip is relevant, and payment method changes which questions need to be asked. A conversational flow lets the application reveal only the next decision that matters.

The live receipt is equally important to the purpose of the project. I wanted every answer to have a visible consequence, so the application updates the item list and financial totals as the order develops. This makes the experience more transparent and makes the underlying JavaScript state easier to understand and test.

The project also preserves the personality of Alex, the original assistant, while presenting it as a practical browser application. The chatbot confirms answers, guides checkout, displays simulated completion information, and applies the existing coupon-eligibility rule.

</details>

<a id="design-style-and-inspiration"></a>

<details open>
<summary><h3><strong>Design Style and Inspiration 🎨</strong></h3></summary>

The design is built around a neighborhood-pizzeria counter rather than a generic chatbot interface. The current site uses pizza-red and cheese-yellow accents, cool neutral backgrounds, bold dark borders, rounded panels, and offset shadows throughout its pages.

The desktop ordering layout separates conversation from confirmation. The chat window is the active workspace, while the receipt remains alongside it so customers can review the developing order. Shared navigation, typography, and footer styling connect the Order, Menu, Our Story, Visit, and 404 pages.

On smaller screens, the layout adapts to narrower widths and the navigation changes to its mobile presentation.

</details>

<a id="main-color-palette"></a>

<details open>
<summary><h3><strong>Main Color Palette 🌈</strong></h3></summary>

The palette below comes directly from `src/styles/shared.css`. I included the named project color tokens and the interface jobs they perform. These are the shared design tokens used by the current project. Each swatch is a local image stored in `docs/swatches/` and matches its CSS hex value. The brand typeface is Galaxy 1, loaded locally through `src/styles/brand-fonts.css`, while Nunito and Alfa Slab One are requested from Google Fonts.

| Swatch | CSS Token | Hex | Use in the Interface |
| :---: | --- | --- | --- |
| ![#11161C](./docs/swatches/11161c.png) | `--ink-black` | `#11161C` | Main text, outlines, borders, and offset shadows |
| ![#5E6B78](./docs/swatches/5e6b78.png) | `--slate-gray` | `#5E6B78` | Secondary text and muted interface copy |
| ![#AEB9C6](./docs/swatches/aeb9c6.png) | `--fog-gray` | `#AEB9C6` | Neutral borders and subdued accents |
| ![#C3CCD6](./docs/swatches/c3ccd6.png) | `--mist-gray` | `#C3CCD6` | Soft neutral separators and backgrounds |
| ![#AEB9C6](./docs/swatches/aeb9c6.png) | `--haze-gray` | `#AEB9C6` | Alternate muted gray accents |
| ![#F4F7FA](./docs/swatches/f4f7fa.png) | `--ice-gray` | `#F4F7FA` | Pale page and section backgrounds |
| ![#FFFFFF](./docs/swatches/ffffff.png) | `--pure-white` | `#FFFFFF` | White panels, controls, and foreground surfaces |
| ![#F8FAFC](./docs/swatches/f8fafc.png) | `--cool-white` | `#F8FAFC` | Light card and section surfaces |
| ![#EEF2F6](./docs/swatches/eef2f6.png) | `--soft-gray` | `#EEF2F6` | Subtle gray panel and navigation backgrounds |
| ![#DCE3EB](./docs/swatches/dce3eb.png) | `--brand-hero-gray` | `#DCE3EB` | Muted gray background for branded hero treatments |
| ![#FFD166](./docs/swatches/ffd166.png) | `--pizza-yellow` | `#FFD166` | Yellow call-to-action buttons and highlighted surfaces |
| ![#D2451F](./docs/swatches/d2451f.png) | `--pizza-red` | `#D2451F` | Red brand accents, prominent messages, and actions |
| ![#C02739](./docs/swatches/c02739.png) | `--cherry-red` | `#C02739` | Deeper red accents and emphasis |
| ![#4F7A3F](./docs/swatches/4f7a3f.png) | `--herb-green` | `#4F7A3F` | Green success or positive-status accents |
| ![#48515B](./docs/swatches/48515b.png) | `--receipt-shadow-gray` | `#48515B` | Receipt shadow and depth treatments |
| ![#3A434E](./docs/swatches/3a434e.png) | `--footer-rule-gray` | `#3A434E` | Footer rules and dividers |

</details>

<a id="preview-screenshots"></a>

<details open>
<summary><h3><strong>Preview Screenshots 🖼️</strong></h3></summary>

The repository contains the logo and restaurant imagery, but no dedicated screenshots of the rendered website. Visit the [live demonstration](https://thewebwitch3.github.io/pizza-planet/) to explore the current interface.

</details>

<a id="key-features"></a>

<details open>
<summary><h2><strong>Key Features ✨</strong></h2></summary>

- Guided chatbot with individual prompts, response validation, and answer suggestions.
- Pizza size, toppings, crust, and quantity selection, with an option to add more pizzas.
- Carryout and delivery branches, and cash or demo-card checkout paths.
- Live itemized receipt with subtotal, tax, delivery fee, optional tip, and final total.
- A simulated completion/status experience and next-order coupon eligibility.
- Separate menu, fictional restaurant history, visit/contact, and branded 404 pages.
- Shared responsive navigation and reusable components across the main pages.
- Step-specific answer chips, inline validation feedback, restart controls, and a short simulated processing countdown.
- Preserved original Python console application for comparison with the modern browser version.
- GitHub Actions workflows for formatting and pull-request formatting checks through the shared standards repository.

</details>

---

<a id="tech-stack"></a>

<details open>
<summary><h2><strong>Tech Stack 🛠️</strong></h2></summary>

| Technology | What I Use It For |
| --- | --- |
| HTML5 | Entry and page documents, metadata, and accessible content containers |
| CSS3 | Shared design tokens, component styling, page layouts, responsive breakpoints, and focus states |
| Native JavaScript modules | Rendering page components, controlling chat steps, validating answers, and calculating totals |
| GitHub Pages | Hosting the static site without a build system or server-side ordering backend |
| Google Fonts | Loading Nunito and Alfa Slab One at runtime; these are not locally bundled font files |
| Local TrueType font | Galaxy 1, exposed in CSS as `PizzaPlanetName`; redistribution rights are not verified |
| Python 3 | Preserved standalone console implementation in `original/` |
| Visual Studio project files | Historical `.sln` and `.pyproj` files for the original Python project |
| GitHub Actions | Shared formatting and formatting-check workflows; not required to run the website |

</details>

---

<a id="live-demo"></a>

<details open>
<summary><h2><strong>Live Demo 🚀</strong></h2></summary>

[https://thewebwitch3.github.io/pizza-planet/](https://thewebwitch3.github.io/pizza-planet/)

</details>

---

<a id="installation"></a>

<details open>
<summary><h2><strong>Installation 📦</strong></h2></summary>

Pizza Planet is a static browser project, so it does not require a backend, database, package installation, or build command for the current version. Its JavaScript uses native ES modules, so I run the site through a local HTTP server rather than opening HTML files directly through `file://`.

</details>

---

<a id="local-use"></a>

<details open>
<summary><h3><strong>Local Use 💻</strong></h3></summary>

1. Clone or download the repository.
2. Keep `index.html`, `404.html`, `pages/`, `public/`, and `src/` in their existing relative locations.
3. Serve the repository root with a local HTTP server (for example, `python -m http.server 8000`).
4. Open `http://localhost:8000/` in a modern browser.
5. Test the complete order path, including multiple pizzas, carryout and delivery, cash and demo card, invalid input, tips, reset behavior, and mobile layout before publishing changes.

</details>

<a id="github-pages-deployment"></a>

<details open>
<summary><h3><strong>GitHub Pages Deployment 🌐</strong></h3></summary>

The current application is compatible with GitHub Pages because its ordering logic runs entirely in the browser. Keep `index.html` at the repository root and preserve the relative asset paths, then publish from **Settings → Pages → Deploy from a branch → main → / (root)**. The root page redirects visitors to `pages/order.html`. The website uses relative paths for internal navigation, scripts, styles, and assets, so changing the GitHub account or hosting subpath does not require changing the normal website pages. The repository-specific README badges, public demo URL, and shared cross-repository workflow references still require explicit repository identifiers. If the account or repository is renamed, update those references and confirm the Pages deployment URL.

</details>

<a id="original-python-version"></a>

<details open>
<summary><h3><strong>Original Python Version 🐍</strong></h3></summary>

The original console application is preserved for historical comparison, rather than as a dependency of the website. With Python 3 installed, run the following command from the repository root:

```bash
python original/CIS110_Pizza_Ordering_Chatbot.py
```

The original version prompts for name, size, flavor, crust, quantity, and fulfillment; calculates tax and delivery; applies the future-order coupon eligibility rule; and runs a three-minute countdown. Its medium pizza price is $14.99 rather than the browser version’s $13.99. The historical implementation retains its original limitations, including a faulty blank-crust retry expression. Enter a nonblank crust value when trying the original version.

</details>

<a id="usage"></a>

<details open>
<summary><h2><strong>Usage 🧭</strong></h2></summary>

I start on the Order page, enter a customer name, and answer Alex’s questions about size, toppings, crust, and quantity using the answer field or suggested choices. I can add more pizzas to the same ticket, choose carryout or delivery, and select cash or the demo-card flow. For a fictional card order, I can use the suggested test values `4242 4242 4242 4242`, `08/29`, and `123`. Delivery orders offer a driver tip, while carryout skips that step. The receipt updates as pizzas and checkout choices are committed. After a brief simulated countdown, the chatbot shows confirmation, an estimated pickup or delivery time, and any earned coupon. I can place another order or restart to clear the current state. The other navigation links lead to the menu, fictional history, and visit information.

</details>

---

<a id="project-structure"></a>

<details open>
<summary><h2><strong>Project Structure 🗂️</strong></h2></summary>

The repository separates the working order flow into page-level components, reusable interface components, controllers, data, utilities, and styles. The shared application shell keeps the fictional restaurant's navigation and branding consistent across its pages.

</details>

---

<a id="pages-included"></a>

<details open>
<summary><h3><strong>Pages Included 📄</strong></h3></summary>

| Page / File | What It Actually Displays or Does |
| --- | --- |
| `index.html` | Root entry point that redirects visitors to the Order page |
| `pages/order.html` | Ordering page document that loads the chat, pizza-order introduction, and live receipt |
| `pages/menu.html` | Menu page showing size prices, crust choices, toppings, and other food/drink categories |
| `pages/story.html` | Fictional pizzeria history, milestones, and story artwork |
| `pages/visit.html` | Fictional location, contact information, opening hours, and visit/delivery messaging |
| `404.html` | Dedicated missing-page experience with matching branding, navigation, and a link back to ordering |

</details>

<a id="core-files-and-architecture"></a>

<details open>
<summary><h3><strong>Core Files and Architecture 🧩</strong></h3></summary>

| File or Folder | Specific Responsibility |
| --- | --- |
| `src/index.js` | Starts the application and shows a fallback message if loading fails |
| `src/App.js` | Selects the requested page, builds the shared header/footer shell, and loads nested components |
| `src/pages/` | Provides the four page-level renderers and page-specific initialization |
| `src/components/layout/` | Builds the site header, navigation, mobile menu, contact link, footer, and business details |
| `src/components/chat/` | Renders conversation messages, answer controls, validation feedback, and receipt sections |
| `src/components/order/` | Assembles the ordering hero, chat panel, demonstration notice, and receipt column |
| `src/components/menu/` | Renders pizza sizes, crusts, toppings, sides, and menu calls to action |
| `src/components/story/` | Renders the fictional timeline, milestones, imagery, and story call to action |
| `src/components/visit/` | Renders address, hours, contact, delivery information, and visit call to action |
| `src/controllers/orderChatController.js` | Maintains current order state, advances the conversation, handles branches, and coordinates receipt updates |
| `src/types/order.js` | Defines the ordered set of chatbot steps, including optional checkout branches |
| `src/utils/validation.js` | Parses and validates names, sizes, toppings, crusts, quantities, payment details, tips, and yes/no answers |
| `src/utils/pricing.js` | Stores pizza prices, tax/fee constants, rounding helpers, totals, and coupon eligibility rules |
| `src/data/menu.js` | Supplies displayed pizza sizes, crust descriptions, toppings, sides, drinks, and sweets |
| `src/data/site.js` | Supplies the fictional shop identity, contact details, hours, history milestones, and image paths |
| `src/data/navigation.js` | Supplies shared navigation destinations and labels |
| `src/styles/shared.css` | Defines global colors, typography, controls, header/footer styling, and accessibility helpers |
| `src/styles/order.css` | Styles the ordering hero, chat interface, receipt, and order-page layout |
| `src/styles/menu.css` | Styles menu sections, item cards, and pricing presentation |
| `src/styles/story.css` | Styles the story timeline and related artwork/content |
| `src/styles/visit.css` | Styles location, hours, and contact sections |
| `src/styles/not-found.css` | Styles the branded 404 content and its mobile navigation treatment |
| `src/styles/brand-fonts.css` | Defines the locally loaded brand typeface and its wordmark sizing |
| `public/` | Contains the logo, pizza/shop photography, and locally bundled brand font used by the site |
| `src/components/ui/` | Provides the reusable checker-strip component |
| `original/` | Preserves the Python script and Visual Studio project/solution files |
| `.github/workflows/format.yml` | Calls the shared standards formatting workflow on pushes to `main` or manual dispatch |
| `.github/workflows/format-check.yml` | Calls the shared formatting check on pull requests targeting `main` or manual dispatch |
| `LICENSE` | Sets the proprietary terms for my original project contributions |
| `THIRD_PARTY_NOTICES.md` | Documents identified third-party materials and their applicable license notices |

</details>

<a id="file-and-folder-structure"></a>

<details open>
<summary><h3><strong>File and Folder Structure 🌳</strong></h3></summary>

```text
pizza-planet/
├── .github/
│   └── workflows/
│       ├── format-check.yml
│       └── format.yml
├── docs/
│   └── swatches/
│       ├── 11161c.png
│       ├── 3a434e.png
│       ├── 48515b.png
│       ├── 4f7a3f.png
│       ├── 5e6b78.png
│       ├── aeb9c6.png
│       ├── c02739.png
│       ├── c3ccd6.png
│       ├── d2451f.png
│       ├── dce3eb.png
│       ├── eef2f6.png
│       ├── f4f7fa.png
│       ├── f8fafc.png
│       ├── ffd166.png
│       └── ffffff.png
├── original/
│   ├── .gitignore
│   ├── CIS110 Pizza Ordering Chatbot.pyproj
│   ├── CIS110 Pizza Ordering Chatbot.sln
│   ├── CIS110_Pizza_Ordering_Chatbot.py
│   └── git.keep
├── pages/
│   ├── menu.html
│   ├── order.html
│   ├── story.html
│   └── visit.html
├── public/
│   ├── fonts/
│   │   └── brand-name.ttf
│   ├── hero-pizza.jpg
│   ├── pizza-oven.jpg
│   ├── pizza-planet-logo.png
│   ├── pizza-planet-shop.jpg
│   └── pizza-sides.jpg
├── src/
│   ├── components/
│   │   ├── chat/
│   │   │   ├── answer/
│   │   │   │   ├── AnswerBar.js
│   │   │   │   ├── AnswerChips.js
│   │   │   │   ├── AnswerCompleteState.js
│   │   │   │   ├── AnswerFeedback.js
│   │   │   │   ├── AnswerForm.js
│   │   │   │   ├── AnswerPrompt.js
│   │   │   │   └── AnswerResetButton.js
│   │   │   ├── receipt/
│   │   │   │   ├── ReceiptCoupon.js
│   │   │   │   ├── ReceiptFootnote.js
│   │   │   │   ├── ReceiptHeader.js
│   │   │   │   ├── ReceiptPanel.js
│   │   │   │   ├── ReceiptPaper.js
│   │   │   │   ├── ReceiptPizzaList.js
│   │   │   │   ├── ReceiptRow.js
│   │   │   │   ├── ReceiptStatus.js
│   │   │   │   ├── ReceiptSummary.js
│   │   │   │   └── ReceiptTotals.js
│   │   │   ├── ChatThread.js
│   │   │   └── MessageBubble.js
│   │   ├── layout/
│   │   │   ├── FooterBrand.js
│   │   │   ├── FooterFindUs.js
│   │   │   ├── FooterHours.js
│   │   │   ├── FooterLegal.js
│   │   │   ├── HeaderLogo.js
│   │   │   ├── HeaderMenuButton.js
│   │   │   ├── HeaderMobileMenu.js
│   │   │   ├── HeaderNav.js
│   │   │   ├── HeaderPhoneLink.js
│   │   │   ├── SiteFooter.js
│   │   │   └── SiteHeader.js
│   │   ├── menu/
│   │   │   ├── MenuCrusts.js
│   │   │   ├── MenuCta.js
│   │   │   ├── MenuHeader.js
│   │   │   ├── MenuSides.js
│   │   │   ├── MenuSizeCard.js
│   │   │   ├── MenuSizes.js
│   │   │   └── MenuToppings.js
│   │   ├── order/
│   │   │   ├── OrderChatPanel.js
│   │   │   ├── OrderChatPanelHeader.js
│   │   │   ├── OrderDemoNotice.js
│   │   │   ├── OrderHero.js
│   │   │   └── OrderReceiptColumn.js
│   │   ├── story/
│   │   │   ├── StoryCta.js
│   │   │   ├── StoryHeader.js
│   │   │   ├── StoryMilestone.js
│   │   │   ├── StoryOvenFigure.js
│   │   │   └── StoryTimeline.js
│   │   ├── ui/
│   │   │   └── CheckerStrip.js
│   │   └── visit/
│   │       ├── VisitAddressTile.js
│   │       ├── VisitContactCard.js
│   │       ├── VisitCta.js
│   │       ├── VisitDeliveryTile.js
│   │       ├── VisitHeader.js
│   │       └── VisitHours.js
│   ├── controllers/
│   │   └── orderChatController.js
│   ├── data/
│   │   ├── menu.js
│   │   ├── navigation.js
│   │   └── site.js
│   ├── pages/
│   │   ├── MenuPage.js
│   │   ├── OrderPage.js
│   │   ├── StoryPage.js
│   │   └── VisitPage.js
│   ├── styles/
│   │   ├── brand-fonts.css
│   │   ├── menu.css
│   │   ├── not-found.css
│   │   ├── order.css
│   │   ├── shared.css
│   │   ├── story.css
│   │   └── visit.css
│   ├── types/
│   │   └── order.js
│   ├── utils/
│   │   ├── pricing.js
│   │   └── validation.js
│   ├── App.js
│   └── index.js
├── 404.html
├── index.html
├── LICENSE
├── README.md
└── THIRD_PARTY_NOTICES.md
```

</details>

<a id="ordering-model"></a>

<details open>
<summary><h2><strong>Ordering Model 🧮</strong></h2></summary>

The pricing constants are defined in `src/utils/pricing.js`. The Menu page imports the same size prices that the order flow uses, reducing the chance of displaying a different amount from the receipt.

| Pricing Rule | Implemented Behavior |
| --- | --- |
| Small pizza | $8.99 base price |
| Medium pizza | $13.99 base price |
| Large pizza | $17.99 base price |
| Tax | 10% of the pizza subtotal, rounded to cents |
| Carryout | No fulfillment fee |
| Delivery | $5.00 fulfillment fee |
| Tip | Optional amount added to the checkout total when applicable |
| Final total | Pizza subtotal + tax + fulfillment fee + tip |
| Coupon | $10 future-order coupon when the final total, including tax, delivery and tip, reaches $50; not an immediate discount |
| Toppings and crust | Stored on each pizza line; no surcharge is currently included in checkout calculations |
| Quantity | 1–50 whole pizzas per configured line |
| Simulated ETA | 20–25 minutes for carryout; 35–45 minutes for delivery |

The controller builds the current order, uses dedicated validation functions for each response, and computes receipt totals through the shared pricing utilities. The separate `totalCost` value represents subtotal plus delivery fee, while the checkout total also includes tax and tip. Names must be nonblank and no longer than 40 characters; topping input is free-form and space-separated rather than restricted to the displayed menu. The four crust options are thin, thick, pan, and deep dish. The card path validates the shape of fictional card information, **not** real payment details. No payment is processed.

The menu advertises a $2.50 pan-crust surcharge and a $5.00 deep-dish surcharge, but the current checkout calculates each pizza using its size price alone. The additional sides, drinks, and sweets are displayed for presentation only and cannot currently be ordered through the chatbot.

</details>

---

<a id="customization-guide"></a>

<details open>
<summary><h2><strong>Customization Guide 🎨</strong></h2></summary>

I update shared colors and global controls in `src/styles/shared.css`, then adjust individual pages in their corresponding stylesheets. Menu descriptions and displayed options belong in `src/data/menu.js`; shop details and story milestones belong in `src/data/site.js`. Pizza prices, tax, delivery fees, and coupon thresholds belong in `src/utils/pricing.js`. Chat prompts and transitions are coordinated in `src/controllers/orderChatController.js`, while input validation is isolated in `src/utils/validation.js`. Changes to any price or ordering branch should be checked against the receipt and displayed menu.

</details>

---

<a id="accessibility-and-browser-compatibility"></a>

<details open>
<summary><h2><strong>Accessibility and Browser Compatibility ♿</strong></h2></summary>

The site uses semantic page structure, native form controls, focus-visible styles, a keyboard skip link, and reduced-motion handling. Responsive CSS adapts the layout and navigation to narrower screens. I designed it for current browsers that support native JavaScript modules. These implementation choices are not a claim that every device, browser version, or assistive-technology combination has passed a formal accessibility audit.

</details>

---

<a id="repository-relationship"></a>

<details open>
<summary><h2><strong>Repository Relationship 🔗</strong></h2></summary>

The Order, Menu, Our Story, Visit, and 404 pages are parts of the same Pizza Planet website. The four main pages share a dynamically rendered application shell; the 404 page is standalone and uses matching shared styles. The ordering interface is the interactive demonstration, while the remaining pages provide the surrounding fictional restaurant experience.

The [`original/`](./original/) directory preserves the initial CIS110 Python implementation separately. It is not loaded or executed by the browser application. The two formatting workflows reference my [shared GitHub standards repository](https://github.com/thewebwitch3/github-standards) at `v1`; this is a development-time relationship, not a website runtime dependency.

</details>

---

<a id="project-scope-and-limitations"></a>

<details open>
<summary><h2><strong>Project Scope and Limitations 📌</strong></h2></summary>

Pizza Planet is a **fictional portfolio demonstration**. The restaurant, street address, phone number, hours, and history are presentation content, not a real operating business. No orders reach a kitchen, no payment is charged, and simulated order updates do not reflect real preparation or delivery. Visitors should not enter real card details or sensitive personal information. Order state is held in browser memory and is not a persistent cart. The original Python version is preserved as historical coursework, not as the production ordering engine. The locally bundled Galaxy 1 font and images still require independent provenance and redistribution-rights verification before public publication. See [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for the identified font metadata and outstanding clearance questions.

</details>

---

<a id="possible-future-enhancements"></a>

<details open>
<summary><h2><strong>Possible Future Enhancements 💡</strong></h2></summary>

- Align the displayed pan and deep-dish crust surcharges with checkout, then add a real menu/cart model for toppings, sides, drinks, and their price modifiers.
- Add persistent carts and automated tests for validation and pricing branches.
- Add an authenticated backend and compliant payment processing if I ever turn the demonstration into a real service.
- Add verified screenshots once I have captured the finished pages.

</details>

---

<a id="contributing"></a>

<details open>
<summary><h2><strong>Contributing 🤝</strong></h2></summary>

I welcome practical improvement suggestions and bug reports when they preserve the conversational ordering model and the project's existing visual identity. This is a proprietary project, so suggestions do not grant permission to reuse or redistribute my original code or assets.

</details>

---

<a id="reporting-issues"></a>

<details open>
<summary><h3><strong>Reporting Issues 🐛</strong></h3></summary>

Include the ordering step involved, the value entered, what you expected, what happened instead, and browser/device information when relevant.

</details>

<a id="requesting-additions"></a>

<details open>
<summary><h3><strong>Requesting Additions 📝</strong></h3></summary>

Feature requests should explain how the addition improves the pizza-ordering workflow rather than adding unrelated application features.

</details>

<a id="license"></a>

<details open>
<summary><h2><strong>License 📜</strong></h2></summary>

Copyright © 2026 Alysha Pursley. All rights reserved in my original contributions. This project is proprietary; see [`LICENSE`](./LICENSE) for the applicable terms. Third-party materials remain subject to their own licenses and notices in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

</details>

---

<a id="important-links"></a>

<details open>
<summary><h2><strong>Important Links 🔗</strong></h2></summary>

- **Live project:** https://thewebwitch3.github.io/pizza-planet/
- **Repository:** https://github.com/thewebwitch3/pizza-planet
- **Issues:** https://github.com/thewebwitch3/pizza-planet/issues
- **Shared formatting standards:** https://github.com/thewebwitch3/github-standards
- **Original Python implementation:** [`original/CIS110_Pizza_Ordering_Chatbot.py`](./original/CIS110_Pizza_Ordering_Chatbot.py)
- **Project license:** [`LICENSE`](./LICENSE)
- **Third-party notices:** [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)

</details>

---

<a id="attribution"></a>

<details open>
<summary><h2><strong>Attribution ℹ️</strong></h2></summary>

I retain ownership of my original project contributions only. Externally loaded fonts and the identified locally bundled Galaxy 1 typeface are documented in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md). Inclusion of a notice does not itself establish redistribution permission for assets of unverified origin.

---

<div align="center">

**© 2026 Alysha Pursley. All Rights Reserved.**

</div>

</details>

---

<div align="center">

***Made with ❤️ and a bit of 🪄.***

**©️ 2026 Alysha Pursley, The Web Witch. All Rights Reserved.**

</div>
