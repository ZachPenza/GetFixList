# Fixlist — Deploy to getfixlist.com

## What this is
A Next.js landing page. No database, no auth, no Stripe yet.
CTAs email hello@getfixlist.com directly — you handle everything manually.
Deploy takes about 20 minutes.

## Step 1 — Push to GitHub

1. Go to github.com → sign up / log in → New repository
2. Name it: fixlist
3. Keep it public
4. Don't add README (we have our own files)
5. Click Create repository
6. Follow the instructions GitHub shows you to push existing code:

Open Terminal on your computer, navigate to this folder, then run:
```
git init
git add .
git commit -m "Launch Fixlist"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/fixlist.git
git push -u origin main
```

## Step 2 — Deploy on Vercel

1. Go to vercel.com → sign up with GitHub
2. Click New Project → Import your fixlist repo
3. Framework: Next.js (auto-detected)
4. No environment variables needed yet
5. Click Deploy
6. You get a URL like fixlist.vercel.app — live in 60 seconds

## Step 3 — Add your domain

1. Buy getfixlist.com at namecheap.com (~$12/yr)
2. In Vercel: Settings → Domains → Add → getfixlist.com
3. In Namecheap: copy the DNS records Vercel gives you, paste into Namecheap DNS settings
4. Wait 10–30 minutes for DNS to propagate
5. Done — getfixlist.com is live

## Step 4 — Set up your email

1. Create hello@getfixlist.com
   - Easiest: use Google Workspace ($6/mo) or Zoho Mail (free)
   - Or just forward getfixlist.com email to your personal Gmail via Namecheap email forwarding (free)

2. Every time someone clicks a CTA button on the site, it opens their email client with a pre-filled message to hello@getfixlist.com

## How the manual process works

When someone emails hello@getfixlist.com asking for early access:
1. Reply asking them to send their Salesforce CSV
2. They email you the CSV
3. You upload it to hunter.io bulk verifier
4. Download the results
5. Open in Excel, add a Status column, color code rows green/yellow/red
6. Email the clean file back
7. Ask them to pay via your Stripe payment link

## Adding Stripe payment links (do this today)

1. Go to stripe.com → create account
2. Products → Add Product → "Fixlist Starter" → $30/month recurring → Save → copy Payment Link URL
3. Products → Add Product → "Fixlist Pro" → $100/month recurring → Save → copy Payment Link URL
4. In app/page.js, replace the mailto: links on the pricing buttons with your Stripe payment link URLs
5. Push to GitHub → Vercel auto-redeploys in 30 seconds

## Every future update

Edit any file → save → then:
```
git add .
git commit -m "update"
git push
```
Vercel redeploys automatically in ~30 seconds.
