---
key: launch-check-tools
title: "15 Free Tools to Check Your Site Before Launch"
description: "Speed, security, link previews, accessibility and email: 15 free browser tools I run before putting a site live, plus three curl checks you can copy."
h1: "15 free tools to check your site before launch"
published: 2026-12-02
faqs:
  - q: Do I need to run all 15 before every launch?
    a: No. For a small site, PageSpeed Insights, SSL Labs, opengraph.xyz, WAVE and a broken link check cover most of what goes wrong. Use the rest when something looks off or the site handles logins, payments or a contact form.
  - q: Are these tools really free?
    a: Yes, all of them have a free version that works from the browser without paying. Some ask you to sign up for extra runs or saved history, but the checks in this post work without an account.
  - q: Can I run these checks on localhost?
    a: Most of them need a public URL, because their servers have to reach your site. Use a Vercel or Netlify preview link. WAVE has a browser extension, and Lighthouse in Chrome DevTools works on localhost.
  - q: What should I fix first?
    a: "Anything that breaks for real users: no HTTPS redirect, broken links, a missing preview image when someone shares the link, and contact form emails going to spam. Scores like 92 vs 98 in PageSpeed can wait."
---
Every time I launch a site I tell myself I'll check everything first, and every time something slips through. Usually it's small: the link preview shows up without an image when I share it on WhatsApp, or a page I renamed is still linked from the footer. When I looked at hundreds of developer portfolios for an earlier post, 44% didn't even have an `og:image`.

So I made myself a list. These are 15 free tools I go through before a site goes live, grouped by what they check. None of them need an install, and most take less than a minute.

## Three checks from the terminal

Before opening any tool, I run this. It tells you if `http://` redirects to `https://`, which security headers you send, and whether you have a preview image:

```bash
SITE=example.com

# 1. http:// should answer 301 or 308 and point to https://
curl -sI "http://$SITE" | head -n 3

# 2. The security headers you're sending (an empty result means none)
curl -sI "https://$SITE" | grep -iE "strict-transport|content-security|x-frame|x-content-type|referrer-policy|permissions-policy"

# 3. Your link preview image
curl -sL "https://$SITE" | grep -o '<meta[^>]*og:image[^>]*>'
```

If any of the three comes back empty, you already know where to start.

## Speed

1. **[PageSpeed Insights](https://pagespeed.web.dev/).** Google's report on load time and Core Web Vitals. Look at the mobile tab first, since that's where most visits come from.
2. **[WebPageTest](https://www.webpagetest.org/).** Slower than PageSpeed, but it shows a waterfall of every file your page loads, so you can see which one is holding things up.
3. **[Squoosh](https://squoosh.app/).** Compresses images in the browser and converts them to WebP or AVIF. A 3 MB hero photo is the most common reason a page feels slow.

## Security

4. **[SSL Labs](https://www.ssllabs.com/ssltest/).** Grades your HTTPS setup from A+ to F. On Vercel or Netlify you'll usually get an A without doing anything; on your own server it catches old protocols.
5. **[Security Headers](https://securityheaders.com/).** Gives your response headers a grade and tells you which ones are missing.
6. **[Mozilla Observatory](https://developer.mozilla.org/en-US/observatory).** Similar to Security Headers but stricter, and it explains each problem with links to the MDN docs.

## Link previews and search

7. **[opengraph.xyz](https://www.opengraph.xyz/).** Shows how your link looks when shared on X, LinkedIn, Facebook and others, and what tags are missing.
8. **[Rich Results Test](https://search.google.com/test/rich-results).** Checks your structured data (FAQ, article, product) and shows what Google can read from it.
9. **[RealFaviconGenerator checker](https://realfavicongenerator.net/favicon-checker).** Tells you if your favicon works on every device, including the Apple touch icon that iPhones use when someone saves your site.

## Quality and accessibility

10. **[WAVE](https://wave.webaim.org/).** Marks accessibility problems right on top of your page: missing alt text, low contrast, buttons without a label.
11. **[W3C Nu HTML Checker](https://validator.w3.org/nu/).** Finds broken HTML, like a `<div>` inside a `<p>` or duplicate IDs. Some warnings are noise, but errors are worth a look.
12. **[Dead Link Checker](https://www.deadlinkchecker.com/).** Crawls your site and lists every link that returns a 404 or an error.
13. **[Can I use](https://caniuse.com/).** Before you ship that new CSS feature, check which browsers support it.
14. **[Responsively App](https://responsively.app/).** A free desktop browser that shows your site on several screen sizes at once. Faster than resizing the window by hand.

## Email

15. **[MXToolbox](https://mxtoolbox.com/SuperTool.aspx).** If your site sends email (a contact form, a signup), check your domain's SPF, DKIM and DMARC records here. Without them, those emails end up in spam and you never find out.

## How I use the list

I don't run all 15 every time. For a landing page or a portfolio it's the curl checks, PageSpeed, opengraph.xyz, WAVE and Dead Link Checker, about ten minutes total. The security and email ones come in when the site has a login, a form or payments.

Fix what breaks for people first: redirects, broken links, previews and spam. Moving a score from 92 to 98 can wait until after launch.

## More tools like these

I keep a longer list of free tools for everyday dev work (JSON, regex, colors, icons, images) on collections.dev, my site of short dev guides. [It's in Spanish, but the links speak for themselves](https://collections.wickz.dev/articles/herramientas-gratis-devs?utm_source=blog&utm_campaign=launch-check-tools).
