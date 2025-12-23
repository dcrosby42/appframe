  discover="true"}
- Layout

# Container

Use `.container` for a centered viewport or `.container-fluid` for a
full-width layout.

Content

- [Breakpoints](/docs/container){.secondary discover="true"}
- [Fixed width](/docs/container#fixed-width){.secondary discover="true"}
- [Fluid width](/docs/container#fluid-width){.secondary discover="true"}
- [Semantic containers](/docs/container#semantic-containers){.secondary
  discover="true"}

Pico includes six default breakpoints. These breakpoints can be
customized with [Sass](/docs/sass){discover="true"}.

  Device              Breakpoint   Viewport
  ------------------- ------------ ----------
  Extra small         \<576px      100%
  Small               ≥576px       510px
  Medium              ≥768px       700px
  Large               ≥1024px      950px
  Extra large         ≥1280px      1200px
  Extra extra large   ≥1536px      1450px

`.container` and `.container-fluid` are not available in the
[class‑less version](/docs/classless){discover="true"} (see [Semantic
containers](/docs/container#semantic-containers){discover="true"} for an
alternative).

## Fixed width[\#](#fixed-width){#fixed-width .secondary tabindex="-1"}

`.container` provides a centered container with a fixed width.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<body>
  <main class="container">
    ...
  </main>
</body>
```

## Fluid width[\#](#fluid-width){#fluid-width .secondary tabindex="-1"}

`.container-fluid` provides a full-width container.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<body>
  <main class="container-fluid">
    ...
  </main>
</body>
```

## Semantic containers[\#](#semantic-containers){#semantic-containers .secondary tabindex="-1"}

In the classless version, [`<`{.language-html}]{.token .tag
.punctuation}[`header`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation},
[`<`{.language-html}]{.token .tag
.punctuation}[`main`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}, and
[`<`{.language-html}]{.token .tag
.punctuation}[`footer`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} inside
[`<`{.language-html}]{.token .tag
.punctuation}[`body`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} act as containers
to define a centered or a fluid viewport.

See [Class-less version](/docs/classless){discover="true"}.

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.container.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Layout

# Landmarks & section

Structure your pages with semantic landmarks and sections for
better accessibility and graceful spacings.

Content

- [Landmarks](/docs/landmarks-section){.secondary discover="true"}
- [Custom root
  container](/docs/landmarks-section#root-container){.secondary
  discover="true"}
- [Section](/docs/landmarks-section#section){.secondary discover="true"}

[`<`{.language-html}]{.token .tag
.punctuation}[`header`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation},
[`<`{.language-html}]{.token .tag
.punctuation}[`main`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} and
[`<`{.language-html}]{.token .tag
.punctuation}[`footer`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} as direct children
of [`<`{.language-html}]{.token .tag
.punctuation}[`body`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} provide a
responsive vertical `padding`

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<body>
  <header>...</header>
  <main>...</main>
  <footer>...</footer>
</body>
```

## Root container[\#](#root-container){#root-container .secondary tabindex="-1"}

If you need to customize the default root container for
[`<`{.language-html}]{.token .tag
.punctuation}[`header`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation},
[`<`{.language-html}]{.token .tag
.punctuation}[`main`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}, and
[`<`{.language-html}]{.token .tag
.punctuation}[`footer`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}, you can recompile
Pico with another CSS selector.

Useful for [React](https://reactjs.org/),
[Gatsby](https://www.gatsbyjs.com/), or [Next.js](https://nextjs.org/).

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
/* Custom Class-less version for React */
@use "pico" with (
  
  // Define the root element used to target <header>, <main>, <footer>
  // with $enable-semantic-container and $enable-responsive-spacings
  $semantic-root-element: "#root",
  
  // Enable <header>, <main>, <footer> inside $semantic-root-element as containers
  $enable-semantic-container: true,

  // Enable .classes
  $enable-classes: false
)
```

The code above will compile Pico with the containers defined like this:

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
/* Containers */
#root > header,
#root > main,
#root > footer {
  ...
}
```

Learn more about [compiling a custom version of Pico with
SASS](/docs/sass){discover="true"}.

## Section[\#](#section){#section .secondary tabindex="-1"}

[`<`{.language-html}]{.token .tag
.punctuation}[`section`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} provides a
responsive `margin-bottom` to separate your sections.

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.landmarks-section.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Layout

# Grid

Create minimal responsive layouts with `.grid` to enable
auto-layout columns.

Content

- [Syntax](/docs/grid){.secondary discover="true"}
- [About CSS Grids](/docs/grid#about-css-grids){.secondary
  discover="true"}

column

1

2

3

4

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<div class="grid">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
</div>
```

Columns intentionally collapse on small devices (`<768px`).

`.grid` is not available in the
[class‑less version](/docs/classless){discover="true"}.

## About CSS Grids[\#](#about-css-grids){#about-css-grids .secondary tabindex="-1"}

As Pico focuses on native HTML elements, we kept this grid system
minimalist.

A complete grid system in flexbox, with all the ordering, offsetting,
and breakpoints utilities, can be heavier than the total size of the
Pico library. Not really in the Pico spirit.

If you need a quick way to prototype or build a complex layout, you can
look at **Flexbox grid layouts**---for example, [Bootstrap Grid
System](https://getbootstrap.com/docs/4.2/getting-started/contents/) or
[Flexbox Grid](http://flexboxgrid.com/).

If you need a light and custom grid, you can look at **CSS Grid
Generators**---for example, [CSS Grid
Generator](https://cssgrid-generator.netlify.app/),
[Layoutit!](http://grid.layoutit.com/), or [Griddy](https://griddy.io/).

Alternatively, you can [learn about CSS
Grid](https://learncssgrid.com/).

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.grid.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Layout

# Overflow auto

`.overflow-auto` enables automatic scrollbars to an element if its
content extends beyond its limits.

Useful to have responsive [`<`{.language-html}]{.token .tag
.punctuation}[`table`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

  Heading   Heading   Heading   Heading   Heading   Heading   Heading   Heading   Heading   Heading
  --------- --------- --------- --------- --------- --------- --------- --------- --------- ---------
  Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell
  Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell
  Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell      Cell

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<div class="overflow-auto">
  <table>
  ...
  </table>
</div>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.overflow-auto.jsx){.secondary
rel="noopener noreferrer" target="_blank"}
