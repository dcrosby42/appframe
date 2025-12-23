  discover="true"}
- Getting started

# Quick start

Link `pico.css` manually or via CDN for a dependency-free setup, or use
NPM or Composer for advanced usage.

Content

- [Install manually](/docs#install-manually){.secondary discover="true"}
- [Usage from CDN](/docs#usage-from-cdn){.secondary discover="true"}
- [Install with NPM](/docs#install-with-npm){.secondary discover="true"}
- [Install with Composer](/docs#install-with-composer){.secondary
  discover="true"}
- [Starter HTML template](/docs#starter-html-template){.secondary
  discover="true"}

There are 4 ways to get started with pico.css:

## Install manually[\#](#install-manually){#install-manually .secondary tabindex="-1"}

[Download
Pico](https://github.com/picocss/pico/archive/refs/heads/main.zip){rel="noopener noreferrer"
target="_blank"} and link `/css/pico.min.css` in the
[`<`{.language-html}]{.token .tag
.punctuation}[`head`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} of your website.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<link rel="stylesheet" href="css/pico.min.css">
```

## Usage from CDN[\#](#usage-from-cdn){#usage-from-cdn .secondary tabindex="-1"}

Alternatively, you can use [jsDelivr
CDN](https://cdn.jsdelivr.net/npm/@picocss/pico@2/){rel="noopener noreferrer"
target="_blank"} to link`pico.min.css`.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css"
>
```

## Install with NPM[\#](#install-with-npm){#install-with-npm .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
npm install @picocss/pico
```

Or

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
yarn add @picocss/pico
```

Then, import Pico into your SCSS file with
[\@use](https://sass-lang.com/documentation/at-rules/use){rel="noopener noreferrer"
target="_blank"}:

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
@use "pico";
```

Learn more about the [customization with
Sass](/docs/sass){discover="true"}.

## Install with Composer[\#](#install-with-composer){#install-with-composer .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
composer require picocss/pico
```

## Starter HTML template[\#](#starter-html-template){#starter-html-template .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <link rel="stylesheet" href="css/pico.min.css">
    <title>Hello world!</title>
  </head>
  <body>
    <main class="container">
      <h1>Hello world!</h1>
    </main>
  </body>
</html>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs._index.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Getting started

# Color schemes

Pico CSS comes with both Light and Dark color schemes, automatically
enabled based on user preferences.

Content

- [Introduction](/docs/color-schemes){.secondary discover="true"}
- [Usage](/docs/color-schemes#usage){.secondary discover="true"}
- [Card example](/docs/color-schemes#example){.secondary
  discover="true"}

The default color scheme is Light. The Dark scheme is automatically
enabled if the user has dark mode enabled
[`prefers-color-scheme`{.language-css}]{.token
.property}[`:`{.language-css}]{.token
.punctuation}` dark`{.language-css}[`;`{.language-css}]{.token
.punctuation}.

.theme-toggle}Turn on dark mode

## Usage[\#](#usage){#usage .secondary tabindex="-1"}

Color schemes can be defined for the entire document using
[`<`{.language-html}]{.token .tag
.punctuation}[`html`{.language-html}]{.token
.tag}[` `{.language-html}]{.token
.tag}[`data-theme`{.language-html}]{.token .tag
.attr-name}[`=`{.language-html}]{.token .tag .attr-value .punctuation
.attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`light`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} or for
specific HTML elements, such as [`<`{.language-html}]{.token .tag
.punctuation}[`article`{.language-html}]{.token
.tag}[` `{.language-html}]{.token
.tag}[`data-theme`{.language-html}]{.token .tag
.attr-name}[`=`{.language-html}]{.token .tag .attr-value .punctuation
.attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`dark`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation}.

Color schemes at the HTML tag level work great for elements such as `a`,
`button`, `table`, `input`, `textarea`, `select`, `article`, `dialog`,
`progress`.

CSS variables specific to the color scheme are assigned to every HTML
tag. However, we have not enforced specific background and color
settings across all HTML tags to maintain transparent backgrounds and
ensure colors are inherited from the parent tag.

For some other HTML tags, you might need to explicitly set
`background-color` and `color`.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
section {
  background-color: var(--pico-background-color);
  color: var(--pico-color);
}
```

## Card example[\#](#example){#example .secondary tabindex="-1"}

## Light card

Login

Remember me

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<article data-theme="light">
  ...
</article>
```

## Dark card

Login

Remember me

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<article data-theme="dark">
  ...
</article>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.color-schemes.jsx){.secondary
rel="noopener noreferrer" target="_blank"}
