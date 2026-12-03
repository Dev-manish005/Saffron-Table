# Saffron Table - Restaurant Website

A complete, responsive, multi-page website for a fictional modern Indian restaurant, with an online menu and a table-booking form. Built with **HTML5, CSS3 and vanilla JavaScript** as the Week 4 project of my internship at **The Developers Arena** (Project Option 1: *Restaurant Website with Menu and Booking*).

## 🔗 Live Demo
**https://dev-manish005.github.io/saffron-table-restaurant/**

## 📄 Pages
| Page | File | What it contains |
|------|------|------------------|
| Home | `index.html` | Hero section, why-us cards, signature dishes, guest reviews, booking call-to-action |
| Menu | `menu.html` | 17 dishes with a category filter (Starters, Mains, Breads & Rice, Desserts, Drinks) |
| About | `about.html` | Restaurant story, values, team and stats |
| Contact | `contact.html` | Table-reservation form, message form (both validated), opening hours, FAQ |
| 404 | `404.html` | Friendly "page not found" page |

## ✅ Features
- **4 content pages** with consistent header, navigation and footer
- **Fully responsive, mobile-first design** (CSS Grid + Flexbox, 3 breakpoints, hamburger menu on phones/tablets)
- **Two contact forms with real-time validation** - required fields, email format, Indian mobile number, date rules (no past dates, closed on Mondays, max 90 days ahead), guest count 1-12, minimum/maximum message length, character counter and a clear error summary
- **Interactive menu filter** that announces the number of dishes to screen readers
- **Image optimisation** - WebP with JPEG fallback (`<picture>`), responsive `srcset`, explicit width/height (no layout shift), lazy loading
- **Accessibility** - semantic landmarks, skip link, one `h1` per page, labelled form fields, `aria-live` errors, visible focus styles, high colour contrast, `prefers-reduced-motion` support
- **SEO basics** - unique titles and meta descriptions, Open Graph tags, favicon

## 🛠️ Built With
- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, media queries)
- JavaScript (vanilla JS, no libraries or frameworks)
- Google Fonts - Playfair Display and Poppins

## 📂 Project Structure
```
saffron-table-restaurant/
├── index.html
├── menu.html
├── about.html
├── contact.html
├── 404.html
├── README.md
├── css/
│   └── style.css          # all styles (mobile-first)
├── js/
│   ├── main.js            # mobile nav, menu filter, footer year
│   └── validation.js      # form validation for both forms
├── images/                # optimised WebP + JPEG images, favicon
└── screenshots/           # screenshots used in the documentation
```

## 🚀 Run Locally
1. Clone the repository
   ```
   git clone https://github.com/Dev-manish005/saffron-table-restaurant.git
   cd saffron-table-restaurant
   ```
2. Open the folder in VS Code and start **Live Server** on `index.html`
   (or simply double-click `index.html` to open it in a browser).

No installation or build step is needed.

## 🌍 Deploy to GitHub Pages
1. Push the project to a GitHub repository named `saffron-table-restaurant`.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/saffron-table-restaurant/`.

(Alternative: drag and drop the project folder onto [Netlify Drop](https://app.netlify.com/drop).)

## 🧪 Testing
Automated checks were run in headless Chromium and passed:
- All pages load (HTTP 200), with one `h1`, landmarks, meta tags, alt text and labelled form fields
- No broken internal links, anchors or image/CSS/JS files
- No horizontal scrolling at 320, 375, 414, 768, 1024 and 1440 px widths on every page
- Mobile menu opens, closes (button, Escape key, link click) and updates `aria-expanded`
- Menu filter shows the correct number of dishes for every category
- 25 form test cases (empty submit, invalid email/phone/date/guests/message, valid submit)

## ℹ️ Notes
- This is a front-end demo: the forms are validated in the browser but **no data is sent to a server**. A real deployment could connect them to a service such as Formspree or Netlify Forms.
- The restaurant, address, phone number, team, reviews and statistics are **fictional sample content**.
- The food and restaurant images are placeholder illustrations. To use real photos, replace the files in `images/` using the same names and sizes (see the filenames in the HTML), and update the `alt` text.

## 👤 Author
**Manish Pradhan**
B.Sc. Information Technology, University of Mumbai

## 📄 License
This project is open for learning purposes.
