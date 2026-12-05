# NextGen
# Temogo Esitang 
# ST10485364
# Github Link
https://github.com/ST10485364/Website1.git)

# Goals
1.	Increase brand awareness
2.	Establish a strong online presence
3.	Deliver reliable and high-quality solutions and services which will exceed the clients' expectations
4.	Provide a platform for the customers so they can purchase our services that will help them have a and working              electricity. 
5.	Educate everyone about the safety of working electricity

# key features
1. index: this would be the introduction to NextGen electricity, the mission statement.
2. About Us page: the description of the company as well as its history, team profiles and contact information.
3. Products/Services page: This will showcase the eco-friendly products, recycling programs and workshops.
4. E-commerce functionality: Online store so people can purchase the eco-friendly.
5. Workshop registration: Online registration system for workshops and events.

# Timeline and milestones
1. Project initiation: Week 1-2 (August 18-31)
2. Research and planning: Week 3-4 (September 1-14)
3. Design and development: Week 5-8 (September 15-October 12)
4. Testing and launch: Week 9-10 (October 13-26)

# Changelog
I managed to make the images display when running the website.
I fixed the navigation system to work when going from the contact page to the index.


# Wireframes
<img width="263" height="361" alt="Screenshot 2026-08-12 203027" src="https://github.com/user-attachments/assets/22d81d40-8824-485c-84df-c786cad8e316" />
<img width="265" height="366" alt="Screenshot 2026-08-12 203505" src="https://github.com/user-attachments/assets/b33907ed-8475-45cb-be13-2e92aed5fe56" />
<img width="271" height="362" alt="Screenshot 2026-08-12 203659" src="https://github.com/user-attachments/assets/6fd96cbd-fd2e-4be4-8ea6-00692a4f56c3" />
<img width="262" height="356" alt="Screenshot 2026-08-12 203815" src="https://github.com/user-attachments/assets/8a462088-b081-494c-ba45-d95678751a09" />
<img width="268" height="373" alt="Screenshot 2026-08-12 203908" src="https://github.com/user-attachments/assets/901e2bab-bbf3-4dd1-ae66-f05092975032" />
<img width="257" height="361" alt="Screenshot 2026-08-12 204336" src="https://github.com/user-attachments/assets/f5b2c5fc-a13e-4002-a116-1a925b138489" />

# Sitemap
<img width="1024" height="768" alt="Pastel Pink and Peach Gradient Creative Agency Graph " src="https://github.com/user-attachments/assets/8c1f29b8-9f2a-4e89-a849-74baf5f53866" />

# Screenshots
<img width="919" height="381" alt="Screenshot 2026-09-18 073732" src="https://github.com/user-attachments/assets/4cc5ec8f-3c93-4c95-a1a5-c0411c5bfe0a" />
<img width="929" height="437" alt="Screenshot 2026-09-18 073809" src="https://github.com/user-attachments/assets/2d3ae573-cc4d-4eea-bc91-c8b9fe3ae858" />
<img width="933" height="287" alt="Screenshot 2026-09-18 073832" src="https://github.com/user-attachments/assets/4139f065-17a7-4562-b3f2-2ad728130864" />
<img width="328" height="382" alt="image" src="https://github.com/user-attachments/assets/27ca2400-85e1-4bd4-846e-cfd278f0084f" />

<img width="187" height="367" alt="image" src="https://github.com/user-attachments/assets/ed4cc976-ceb9-4845-873e-cfd316df9ba7" />

# Changelog

This documents all changes made based on lecturer feedback and self-found bugs.
Dates are in the format.

## Part 3 changes

#### 1. Critical Fix - CSS Folder Not Loading Online
- **Date:** 20 October 2026
- **Problem:** The folder was `CSS/` (uppercase) but the HTML referenced a lowercase path. GitHub Pages is case-sensitive, so the site showed without styling.
- **Files:** All 5 HTML files and the folder structure
- **Change:** Renamed `CSS/` to `css/` and updated all stylesheet links to `css/stylesheet.css`.
- **Result:** Styling loads online.

#### 2. CSS Merge Conflict Removal
- **Date:** 20 October 2026
- **Problem:** Leftover Git merge-conflict text in the CSS.
- **File:** `css/stylesheet.css`
- **Change:** Deleted the lines `<<<<<<< HEAD`, `=======` and `>>>>>>> main`.
- **Result:** Clean CSS file with no Git markers.

#### 3. Fixed Broken `file:///C:/` Link in contact.html
- **Date:** 20 October 2026
- **Problem:** A local file path that only works on my computer.
- **File:** `contact.html`
- **Change:** Replaced it with `<a href="index.html">Home</a>`.
- **Result:** No local file paths, all links work online.

#### 4. Fixed Hero Image Overlap
- **Date:** 20 October 2026
- **Problem:** Hero text overlapped the paragraph on iPad Mini (768px) and iPhone 16 Pro Max (440px).
- **File:** `css/stylesheet.css`
- **Change:** Replaced `position: absolute` with a flex layout (`.Hero-image { display: flex; min-height: 250px; }`, `.Hero-text { position: static; }`).
- **Result:** Hero text stays inside the grey box at all breakpoints.

#### 5. Fixed Missing Message Box
- **Date:** 20 October 2026
- **Problem:** The Contact page showed the Message label but no input area.
- **Files:** `css/stylesheet.css`, `contact.html`
- **Change:** Replaced `#message { display: none; }` with `display: block !important; min-height: 130px;`. Changed the textarea to `rows="6"` and added a placeholder. Removed invalid `<br></br>` tags.
- **Result:** The message box is visible and usable.

#### 6. Fixed Navigation Inline Styles and Mobile Cut-off
- **Date:** 20 October 2026
- **Problem:** Inline nav styles, and navigation cut off at 375px.
- **Files:** All 5 HTML files, `css/stylesheet.css`
- **Change:** Removed the inline style from `<ul>` and moved it to CSS with a `@media (max-width: 600px)` rule that wraps the links.
- **Result:** No inline styles, and the nav wraps on small screens.

#### 7. Fixed Button Hover Selector
- **Date:** 20 October 2026
- **File:** `css/stylesheet.css`
- **Change:** `button :hover` changed to `button:hover` (removed the space).
- **Result:** The hover effect works.

#### 8. Fixed Text Alignment
- **Date:** 20 October 2026
- **File:** `css/stylesheet.css`
- **Change:** Changed paragraphs, headings, and the contact and trading-hours sections to `text-align: left`.
- **Result:** Contact and Services text is left aligned.

#### 9. Fixed Broken Image Paths and Hero Image URL
- **Date:** 24 October 2026
- **Files:** All HTML files, `css/stylesheet.css`
- **Change:** Removed the broken hero background URL (`.Hero-image { background-color: #e8e8e8; background-image: none; }`). Image paths are now lowercase, for example `images/pole.jpg`.
- **Result:** All images load.

#### 10. Fixed References (Bing Redirect URLs to Harvard)
- **Date:** 27 October 2026
- **File:** `README.md`
- **Change:** Replaced Bing tracking links with decoded Harvard-style references, for example `Voltstone (2024) ... (Accessed: 27 October 2026).`
- **Result:** 8 references in Harvard format with no tracking links.

#### 11. Logo Added Back to Header
- **Date:** 24 October 2026
- **File:** `index.html`
- **Change:** Re-added `<div class="logo"><img src="images/logo.jpg" alt="NextGen Logo"></div>`.
- **Result:** The logo shows beside the navigation on the home page.

#### 12. Fixed Contact Form Email Bug
- **Date:** 24 October 2026
- **Files:** `contact.html`, `services.html` (later moved into `js/script.js`, see entry 17)
- **Change:** Replaced `'Name:${name}'` (single quotes, no interpolation) with template literals.
- **Result:** The email shows the user's real details.

## Final fixes (GitHub Pages and JavaScript)

#### 13. Moved Pages to Project Root and Renamed Homepage
- **Date:** 5 December 2026
- **Problem:** Pages sat in an `html/` subfolder and there was no `index.html` at the top level, so GitHub Pages returned a 404.
- **Change:** Moved all 5 pages to the root and used `index.html` as the home page. Removed all `../` from paths.
- **Result:** The site opens from the root address.

#### 14. Lowercased Images and Created Single `js` Folder
- **Date:** 5 December 2026
- **Problem:** `Images/` and files such as `Logo.jpg.jpeg` did not match the paths in the HTML, and the script was saved in the wrong folder (`css/script (1).js`).
- **Change:** Renamed to `images/logo.jpg`, `pole.jpg`, `team.jpg`, `transmission.jpg`, `electrician.jpg`. Created `js/script.js` as the only JavaScript file and linked it on all pages.
- **Result:** Images and JavaScript load online.

#### 15. Added Lightbox and Services Search
- **Date:** 5 December 2026
- **Files:** `about.html`, `services.html`, `js/script.js`, `css/stylesheet.css`
- **Change:** Added the image lightbox (click, ×, outside click or Esc to close) to the About page, and a search box that filters the services list on the Services page.
- **Result:** Both features work.

#### 16. Inline Form Validation
- **Date:** 5 December 2026
- **Files:** `services.html`, `enquiry.html`, `contact.html`, `js/script.js`, `css/stylesheet.css`
- **Change:** Removed `alert()` pop-ups. Errors now appear under each field. Added `novalidate` to the forms.
- **Result:** Clear, field-level error messages.

#### 17. Consolidated Form Scripts
- **Date:** 5 December 2026
- **Change:** Removed the inline scripts from the three form pages and moved the logic into `js/script.js`.
- **Result:** One script file, no duplicated code.

#### 18. Second Map Location
- **Date:** 5 December 2026
- **File:** `contact.html`
- **Change:** Added a second map (Midrand branch) beside the head office map. Changed the address text to match the first map (115 West Street, Sandown).
- **Result:** The page shows two locations and the address is consistent.

#### 19. Meta Keywords and Sitemap
- **Date:** 5 December 2026
- **Files:** All 5 HTML files, `sitemap.xml`
- **Change:** Added meta keywords to every page. Created `sitemap.xml` with the GitHub Pages addresses.
- **Result:** Every page has keywords and the sitemap link works.

#### 20. Deployed to GitHub Pages
- **Date:** 5	December	2026
- **Change:** Pushed to GitHub and enabled Pages from the `main` branch.
- **Result:** Live at https://st10485364.github.io/Website1/
	
# References
Voltstone (2024) Difference between licensed and unlicensed electricians. Available at: https://www.voltstone.co.za/difference-between-licensed-unlicensed-electricians/ (Accessed: 27 October 2026).RSB Electrical Inc. (2024) The role and importance of a licensed electrician. Available at: https://www.rsbelectricalinc.com/blog/the-role-and-importance-of-a-licensed-electrician (Accessed: 27 October 2026).Palmer Electric (2024) The difference between commercial, industrial and residential electricians. Available at: https://www.palmer-electric.com/electrician-orlando-florida/the-difference-between-commercial-industrial-residential-electricians/ (Accessed: 27 October 2026).Status.net (2023) Best company slogans, vision and mission statements examples. Available at: https://status.net/articles/best-company-slogans-vision-mission-statements-examples/ (Accessed: 27 October 2026).RocketReach (2024) Terminal Andrae profile. Available at: https://rocketreach.co/terminal-andrae-profile_b5deb304f42e4e85 (Accessed: 27 October 2026).Lucidity (2023) Strategy resources: Company vision statement examples. Available at: https://getlucidity.com/strategy-resources/category/examples/ (Accessed: 27 October 2026).Franking, H. (2023) What are the objectives of an electrical company? Available at: https://franking.home.blog/2023/10/24/what-are-the-objectives-of-an-electrical-company/ (Accessed: 27 October 2026).Shockproof Business (2024) Essential components of an electrical business plan guide. Available at: https://www.shockproofbusiness.com/articles/essential-components-electrical-business-plan-guide/ (Accessed: 27 October 2026).
Pexels (2024) Electrician working on electrical panel. Available at: https://www.pexels.com/search/electrician/ (Accessed: 27 October 2026).
