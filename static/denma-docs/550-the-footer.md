---
title: The footer
section: Campaigns
level: advanced
summary: What every campaign and automation e-mail must carry at its foot, and how your workspace checks it.
---

Letters sent to readers include the following items.

- an unsubscribe link;
- a "view in browser" link;
- your mailing address and any website or public contact email you choose to include.

Transactional e-mails, such as receipts, don't need it, nor do notices such as opt-in and password e-mails.

## Where the details come from

Your workspace's postal address, website and contact e-mail are set on [[go /admin/center Config → General]]. You can send yourself a private preview before adding a mailing address.

## Putting it in a template

Your workspace's templates have the footer already. If you write your own, use these [template tags](/docs/templates):

| Tag | What it writes |
|---|---|
| `{{ CenterFooter }}` | The unsubscribe and "view in browser" links together, small and centred |
| `{{ UnsubscribeURL }}` | The unsubscribe link's address, for a link of your own |
| `{{ MessageURL }}` | The "view in browser" link's address |
| `{{ CenterAddress }}` | Your postal address, a line for each of its lines |
| `{{ CenterWebsite }}` | Your website, as a link |
| `{{ CenterEmail }}` | Your contact e-mail, as a link |

The three details can also be written in as text, as they are on Config → General. The template editor's **Template tags** list marks which required ones a template has.

## How it's checked

- A template for campaigns, HTML or visual, isn't saved without the footer. The message names what's missing. A draft campaign can be saved without it.
- A campaign isn't started, scheduled or tested, and an automation isn't turned on, unless its e-mail has the two links and shows the mailing address and any public contact details you have supplied. A private preview to your own account can be sent while you are setting these up.
- Each e-mail is checked again as it's sent.

::: note
After you change your workspace's details, an e-mail being sent may show them as they were for up to 30 days, so a campaign under way isn't stopped.
:::

## Showing the From address

On a campaign's [[ui globals.terms.campaign]] tab, **Show the From address as the workspace's e-mail** puts the campaign's From address in the footer, in place of your contact e-mail, such as a newsletter editor's address. Where replies go is set by **Reply-to**.
