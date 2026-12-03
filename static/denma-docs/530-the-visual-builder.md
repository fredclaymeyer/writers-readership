---
title: The visual builder
section: Campaigns
level: basics
summary: Build an e-mail from blocks of text, headings, images and buttons, and format its text as you type.
---

The visual builder makes an e-mail from blocks, one under another. It's used by visual campaigns, visual templates and your [workspace's design](/docs/the-center-design). What you see is the e-mail's layout; template tags such as `{{ CenterFooter }}` show as written until the e-mail is sent.

## Blocks

Hover between two blocks and choose **+** to add one:

| Block | What it is |
|---|---|
| **Heading** | A title, in one of three sizes |
| **Text** | Paragraphs, lists, quotes and links |
| **Button** | A link that looks like a button |
| **Image** | A picture, from your workspace's Media |
| **Avatar** | A small round picture, such as a teacher's photo |
| **Divider** | A line across |
| **Spacer** | Empty space |
| **Html** | HTML of your own |
| **Columns** | Two or three blocks side by side |
| **Container** | A box around other blocks, with its own background |

Choose a block to change it. Its settings open beside the e-mail: colours, font, alignment, spacing, and what's particular to it, such as a button's link. Each block has buttons to move it up or down, copy it or delete it.

::: note
On a phone, a block's settings open over the e-mail when you tap it. The button at the top right closes them.
:::

## Writing text

Choose a Text or Heading block and type in the e-mail itself. A Text block's toolbar has bold, italic, strikethrough, links, lists, a quote, text colour and clear formatting. Ctrl+B, Ctrl+I and Ctrl+K (⌘ on a Mac) do bold, italic and a link. A Heading block's has italic, strikethrough, a link, colour and clear formatting, as a heading is bold already.

- **Insert their name** puts in each person's first name or full name, as you choose. See [personalising e-mails](/docs/personalising-emails).
- The colours offered are the ones your e-mail already uses, so it keeps its look.
- Headings are Heading blocks. A Text block has none.
- There's no underline: in an e-mail it looks like a link.

Markdown typed as you write is formatted, such as `**bold**` or `- ` for a list. A Text block's **Format**, in its settings, can make it Markdown instead of rich text: it's then written in its settings, with a bar of its own.

## Images

Choose an Image block, then pick a file from your workspace's [[go /admin/campaigns/media Media]] in its settings, or upload one there. Give it a description in its alternative text, for people who can't see it. See [images and files](/docs/images-and-files).

## The footer

Every campaign and automation e-mail needs your workspace's footer. A new visual campaign has it already, from your template. Keep it: the campaign can't be sent without it. See [the footer](/docs/the-footer).

## Previewing

[[ui campaigns.preview]] above the campaign shows it as it's sent, with its tags filled in and the footer, and a [test](/docs/testing-and-sending) shows it in your own inbox.

## Choosing a font

In **Styles**, use **Font family** to choose a font for the whole letter. Select a heading, paragraph, or button and use **Inspect** to change that block alone. **Match email settings** returns the block to the main font.

Type a name to search. Email fonts appear first. Google Fonts load when selected, and supporting mail apps may fetch them from Google. Other inboxes display a built-in font instead. Under **Preview**, turn on **Preview fallback fonts** to check line breaks and spacing with the substitutes. Switching the preview leaves the original letter unchanged. The exact result still depends on your reader's device.
