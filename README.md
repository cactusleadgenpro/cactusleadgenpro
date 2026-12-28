# Cactus LeadGen Pro website

A responsive, two-page business website built for deployment on Vercel.

## Folder structure

```text
cactus-leadgen-pro/
├── api/
│   └── contact.js
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   └── logo.svg
│   └── js/
│       └── main.js
├── contact.html
├── index.html
├── vercel.json
└── README.md
```

## Replace the logo

Replace `assets/images/logo.svg` with your own logo image. If you use a different filename or format, update the `src` of the logo image in both `index.html` and `contact.html`. Keep the logo image in `assets/images/`.

## Deploy to GitHub and Vercel

1. Download and unzip this folder.
2. Create a new GitHub repository.
3. Upload the contents of this folder to the repository root (make sure `index.html` is at the root, not inside another nested folder).
4. In Vercel, choose **Add New → Project**, import your GitHub repository, and deploy.
5. The site is static HTML/CSS/JS with a Vercel serverless contact endpoint; no build command is required.

## Connect the contact form

The form uses the Vercel function at `api/contact.js` and Resend to email inquiries to you.

1. Create an account at [Resend](https://resend.com/) and create an API key.
2. Verify a domain with Resend if you want to send from your own business email address.
3. In Vercel, open **Project → Settings → Environment Variables** and add:
   - `RESEND_API_KEY` = your Resend API key
   - `CONTACT_TO` = the email address where you want to receive inquiries
   - `CONTACT_FROM` = a verified sender, for example `Cactus LeadGen Pro <website@yourdomain.com>` (optional; the function uses a Resend test sender if omitted)
4. Redeploy after adding the environment variables.

Until the email service is configured, the website pages will work, but the contact form will show that it is not connected. Do not put API keys in frontend files or commit them to GitHub.

## Customize the website

- Main content and services: `index.html`
- Contact page and form labels: `contact.html`
- Colors, layout, and responsive styles: `assets/css/styles.css`
- Mobile menu and contact form behavior: `assets/js/main.js`
- Logo image: `assets/images/logo.svg`

The site intentionally does not display pricing. Visitors are directed to request a free quote.
