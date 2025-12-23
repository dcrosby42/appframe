  discover="true"}
- Components

# Accordions

Toggle sections of content in pure HTML, without JavaScript, using
minimal and semantic markup.

Content

- [Overview](/docs/accordion){.secondary discover="true"}
- [Button variants](/docs/accordion#button-variants){.secondary
  discover="true"}

`name="example"` can be added to multiple [`<`{.language-html}]{.token
.tag .punctuation}[`details`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} so only one can be
open at a time.

Accordion 1

Flamingos are known for their bright pink feathers and distinctive long
necks. These birds are social creatures that live in large groups, and a
group of flamingos is called a flamboyance. They can often be seen
standing on one leg, which helps them conserve body heat.

------------------------------------------------------------------------

Accordion 2

- Kangaroos are marsupials that are native to Australia.
- They are known for their powerful hind legs, which they use to hop
  around.
- Kangaroos can't walk backwards due to the shape of their legs and
  tail.
- Baby kangaroos, called joeys, are born very small and undeveloped and
  must crawl into their mother's pouch to continue developing.
- Some species of kangaroos can leap up to 30 feet in a single bound.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<details name="example" open>
  <summary>Accordion 1</summary>
  <p>...</p>
</details>

<hr />

<details name="example">
  <summary>Accordion 2</summary>
  <ul>
    <li>...</li>
    <li>...</li>
  </ul>
</details>
```

## Button variants[\#](#button-variants){#button-variants .secondary tabindex="-1"}

`role="button"` can be used to turn [`<`{.language-html}]{.token .tag
.punctuation}[`summary`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} into a button.

Button

Owls are nocturnal birds of prey that are known for their distinctive
hooting calls. A group of owls is called a parliament, and these birds
are often associated with wisdom and intelligence. Owls have excellent
hearing and vision, which helps them hunt prey in the dark.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<details>
  <summary role="button">Owls</summary>
  <p>...</p>
</details>
```

Like regular buttons, they come with `.secondary`, `.contrast`, and
`.outline` (Not available in the [class-less
version](/docs/classless){discover="true"}).

Secondary

Ostriches are the largest birds in the world and are native to Africa.
They have long, powerful legs that they use to run at high speeds, and
they can reach up to 45 miles per hour. An ostrich's eye is bigger than
its brain, which is unusual for birds.

Contrast

Koalas are arboreal marsupials that are native to Australia. They are
known for their cute and cuddly appearance, but they can be quite
aggressive if provoked. The fingerprints of koalas are so similar to
those of humans that they have been mistaken for crime scene prints.

Primary outline

Elephants are the largest land animals and highly intelligent with
intricate communication systems. They use infrasonic sounds to talk and
have long memories. They create and maintain habitats for other species,
and can eat up to 300 pounds of vegetation per day. Their elongated
incisor teeth, called tusks, serve various purposes, including digging
and defense.

Secondary outline

Crows are intelligent birds that are known for their problem-solving
abilities. A group of crows is called a murder, and these birds have a
reputation for being mischievous and sometimes even aggressive. Despite
their negative image in some cultures, crows are important for their
role in controlling pest populations and maintaining ecological balance.

Contrast outline

Penguins are flightless birds with a tuxedo-like appearance. They swim
well and can hold their breath for up to 20 minutes. Penguins are
social, forming tight-knit communities, and some mate for life. They
have adaptations to survive in cold climates, including thick feathers
and a layer of fat for insulation.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!-- Secondary -->
<details>
  <summary role="button" class="secondary">Secondary</summary>
  <p>...</p>
</details>

<!-- Contrast -->
<details>
  <summary role="button" class="contrast">Contrast</summary>
  <p>...</p>
</details>

<!-- Primary outline -->
<details>
  <summary role="button" class="outline">Primary outline</summary>
  <p>...</p>
</details>

<!-- Secondary outline -->
<details>
  <summary role="button" class="outline secondary">Secondary outline</summary>
  <p>...</p>
</details>

<!-- Contrast outline -->
<details>
  <summary role="button" class="outline contrast">Contrast outline</summary>
  <p>...</p>
</details>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.accordion.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Card

Create flexible cards with a semantic markup that provides graceful
spacings across various devices and viewports.

Content

- [Syntax](/docs/card){.secondary discover="true"}
- [Sectioning](/docs/card#sectioning){.secondary discover="true"}

I'm a card!

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<article>I’m a card!</article>
```

You can use [`<`{.language-html}]{.token .tag
.punctuation}[`header`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} and
[`<`{.language-html}]{.token .tag
.punctuation}[`footer`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} inside
[`<`{.language-html}]{.token .tag
.punctuation}[`article`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

## Sectioning[\#](#sectioning){#sectioning .secondary tabindex="-1"}

Header

Body

Footer

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<article>
  <header>Header</header>
  Body
  <footer>Footer</footer>
</article>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.card.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Dropdown

Create dropdown menus and custom selects with minimal and semantic HTML,
without JavaScript.

Content

- [Syntax](/docs/dropdown){.secondary discover="true"}
- [Checkboxes and
  radios](/docs/dropdown#dropdowns-with-checkboxes-and-radios){.secondary
  discover="true"}
- [Button variants](/docs/dropdown#button-variants){.secondary
  discover="true"}
- [Validation states](/docs/dropdown#validation-states){.secondary
  discover="true"}
- [Usage with nav](/docs/dropdown#usage-with-nav){.secondary
  discover="true"}

Dropdowns are built with [`<`{.language-html}]{.token .tag
.punctuation}[`details`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`class`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`dropdown`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} as a
wrapper and [`<`{.language-html}]{.token .tag
.punctuation}[`summary`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} and
[`<`{.language-html}]{.token .tag
.punctuation}[`ul`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} as direct children.
Unless they are in a [Nav](/docs/nav){discover="true"}, dropdowns are
`width: 100%;` by default.

Dropdowns are not available in the
[class‑less version](/docs/classless){discover="true"}.

For style consistency with the form elements, dropdowns are styled like
a select by default.

Dropdown

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

SelectSolidLiquidGasPlasma

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!-- Dropdown -->
<details class="dropdown">
  <summary>Dropdown</summary>
  <ul>
    <li><a href="#">Solid</a></li>
    <li><a href="#">Liquid</a></li>
    <li><a href="#">Gas</a></li>
    <li><a href="#">Plasma</a></li>
  </ul>
</details>

<!-- Select -->
<select name="select" aria-label="Select" required>
  <option selected disabled value="">Select</option>
  <option>Solid</option>
  <option>Liquid</option>
  <option>Gas</option>
  <option>Plasma</option>false
</select>
```

## Dropdowns with checkboxes and radios[\#](#dropdowns-with-checkboxes-and-radios){#dropdowns-with-checkboxes-and-radios .secondary tabindex="-1"}

Dropdowns can be used as custom selects with
[`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`radio`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} or
[`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`checkbox`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation}.

Select a phase of matter\...

- Solid
- Liquid
- Gas
- Plasma

Select phases of matter\...

- [ ] Solid
- [ ] Liquid
- [ ] Gas
- [ ] Plasma

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!-- Radios -->
<details class="dropdown">
  <summary>
    Select a phase of matter...
  </summary>
  <ul>
    <li>
      <label>
        <input type="radio" name="phase" value="solid" />
        Solid
      </label>
    </li>
    <li>
      <label>
        <input type="radio" name="phase" value="liquid" />
        Liquid
      </label>
    </li>
    <li>
      <label>
        <input type="radio" name="phase" value="gas" />
        Gas
      </label>
    </li>
    <li>
      <label>
        <input type="radio" name="phase" value="plasma" />
        Plasma
      </label>
    </li>
  </ul>
</details>

<!-- Checkboxes -->
<details class="dropdown">
  <summary>
    Select phases of matter...
  </summary>
  <ul>
    <li>
      <label>
        <input type="checkbox" name="solid" />
        Solid
      </label>
    </li>
    <li>
      <label>
        <input type="checkbox" name="liquid" />
        Liquid
      </label>
    </li>
    <li>
      <label>
        <input type="checkbox" name="gas" />
        Gas
      </label>
    </li>
    <li>
      <label>
        <input type="checkbox" name="plasma" />
        Plasma
      </label>
    </li>
  </ul>
</details>
```

Pico does not include JavaScript code. You will probably need some
JavaScript to interact with these custom dropdowns.

## Button variants[\#](#button-variants){#button-variants .secondary tabindex="-1"}

[`<`{.language-html}]{.token .tag
.punctuation}[`summary`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`role`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`button`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} transforms
the dropdown into a button.

Dropdown as a button

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<details class="dropdown">
  <summary role="button">
    Dropdown as a button
  </summary>
  <ul>
    ...
  </ul>
</details>
```

Like regular buttons, they come with `.secondary`, `.contrast`, and
`.outline` (not available in the [class-less
version](/docs/classless){discover="true"}).

Primary

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Secondary

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Contrast

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Primary outline

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Secondary outline

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Contrast outline

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!-- Primary -->
<details class="dropdown">
  <summary role="button">
    Primary
  </summary>
  <ul>
    ...
  </ul>
</details>

<!-- Secondary -->
<details class="dropdown">
  <summary role="button" class="secondary">
    Secondary
  </summary>
  <ul>
    ...
  </ul>
</details>

<!-- Contrast -->
<details class="dropdown">
  <summary role="button" class="contrast">
    Contrast
  </summary>
  <ul>
    ...
  </ul>
</details>

<!-- Primary outline -->
<details class="dropdown">
  <summary role="button" class="outline">
    Primary outline
  </summary>
  <ul>
    ...
  </ul>
</details>

<!-- Secondary outline -->
<details class="dropdown">
  <summary role="button" class="outline secondary">
    Secondary outline
  </summary>
  <ul>
    ...
  </ul>
</details>

<!-- Contrast outline -->
<details class="dropdown">
  <summary role="button" class="outline contrast">
    Contrast outline
  </summary>
  <ul>
    ...
  </ul>
</details>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Just like any form elements, validation states are provided with
`aria-invalid`.

Valid phase of matter: Solid

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

Debated classification: Plasma

- [Solid](/docs/dropdown){discover="true"}
- [Liquid](/docs/dropdown){discover="true"}
- [Gas](/docs/dropdown){discover="true"}
- [Plasma](/docs/dropdown){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<details class="dropdown">
  <summary aria-invalid="false">
    Valid phase of matter: Solid
  </summary>
  <ul>
    ...
  </ul>
</details>

<details class="dropdown">
  <summary aria-invalid="true">
    Debated classification: Plasma
  </summary>
  <ul>
    ...
  </ul>
</details>
```

## Usage with [`<`{.language-html}]{.token .tag .punctuation}[`nav`{.language-html}]{.token .tag}[`>`{.language-html}]{.token .tag .punctuation}[\#](#usage-with-nav){#usage-with-nav .secondary tabindex="-1"}

You can use dropdowns inside [Nav](/docs/nav){discover="true"}.

To change the alignment of the submenu, simply use
[`<`{.language-html}]{.token .tag
.punctuation}[`ul`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`dir`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`rtl`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation}.

- **Acme Corp**

<!-- -->

- [Services](/docs/dropdown){.secondary discover="true"}
- Account
  - [Profile](/docs/dropdown){discover="true"}
  - [Settings](/docs/dropdown){discover="true"}
  - [Security](/docs/dropdown){discover="true"}
  - [Logout](/docs/dropdown){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#" class="secondary">Services</a></li>
    <li>
      <details class="dropdown">
        <summary>
          Account
        </summary>
        <ul dir="rtl">
          <li><a href="#">Profile</a></li>
          <li><a href="#">Settings</a></li>
          <li><a href="#">Security</a></li>
          <li><a href="#">Logout</a></li>
        </ul>
      </details>
    </li>
  </ul>
</nav>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.dropdown.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Group

Stack forms elements and buttons horizontally with `role="group"` and
`role="search"`.

Content

- [Forms](/docs/group){.secondary discover="true"}
- [Search](/docs/group#search){.secondary discover="true"}
- [Buttons](/docs/group#buttons){.secondary discover="true"}

`role="group"` is used to stack children horizontally.

When used with the [`<`{.language-html}]{.token .tag
.punctuation}[`form`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} tag, the group is
`width: 100%;`.

Unlike `.grid` (see [Grid](/docs/grid){discover="true"}), columns are
not collapsed on mobile devices.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  <fieldset role="group">
    <input name="email" type="email" placeholder="Enter your email" autocomplete="email" />
    <input type="submit" value="Subscribe" />
  </fieldset>
</form>
```

This component is mainly designed for form elements and buttons. It
brings a `:focus` style to the group depending on whether the focused
child is an [`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} or a
[`<`{.language-html}]{.token .tag
.punctuation}[`button`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

The group `:focus` style relies on the `:has()` CSS selector. When
`:has()` is not supported the children have their regular `:focus`
style.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  <fieldset role="group">
    <input name="email" type="email" placeholder="Email" autocomplete="email" />
    <input name="password" type="password" placeholder="Password" />
    <input type="submit" value="Log in" />
  </fieldset>
</form>
```

## Search[\#](#search){#search .secondary tabindex="-1"}

`role="search"` also stacks children horizontally and brings a special
style, consistent with [`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`search`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} (see
[Search input](/docs/forms/input#search){discover="true"}).

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form role="search">
  <input name="search" type="search" placeholder="Search" />
  <input type="submit" value="Search" />
</form>
```

## Buttons[\#](#buttons){#buttons .secondary tabindex="-1"}

`role="group"` is also useful for grouping a series of buttons.

Button

Button

Button

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<div role="group">
  <button>Button</button>
  <button>Button</button>
  <button>Button</button>
</div>
```

Active

Button

Button

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<div role="group">
  <button aria-current="true">Active</button>
  <button>Button</button>
  <button>Button</button>
</div>
```

Button

Button

Button

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<div role="group">
  <button>Button</button>
  <button class="secondary">Button</button>
  <button class="contrast">Button</button>
</div>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.group.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Loading

Add a loading indicator with `aria-busy="true"`{.language-html}.

It can be applied to any block:

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<article aria-busy="true"></article>
```

Any inline element:

[Generating your link\...]{aria-busy="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<span aria-busy="true">Generating your link...</span>
```

Any button:


Please wait...

Please wait...

Please wait...

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<button aria-busy="true" aria-label="Please wait…" />
<button aria-busy="true" aria-label="Please wait…" class="secondary" />
<button aria-busy="true" aria-label="Please wait…" class="contrast" />
<button aria-busy="true" class="outline">Please wait…</button>
<button aria-busy="true" class="outline secondary">Please wait…</button>
<button aria-busy="true" class="outline contrast">Please wait…</button>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.loading.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

## Confirm Your Membership

Thank you for signing up for a membership! Please review the membership
details below:

- Membership: Individual
- Price: \$10

Cancel

Confirm

Components

# Modal

The classic modal component with graceful spacings across devices and
viewports, using the semantic HTML tag [`<`{.language-html}]{.token .tag
.punctuation}[`dialog`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

Content

- [Syntax](/docs/modal){.secondary discover="true"}
- [Demo](/docs/modal#demo){.secondary discover="true"}
- [Utilities](/docs/modal#utilities){.secondary discover="true"}

Modals are built with [`<`{.language-html}]{.token .tag
.punctuation}[`dialog`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} as a wrapper and
[`<`{.language-html}]{.token .tag
.punctuation}[`article`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} for the modal
content.

Inside [`<`{.language-html}]{.token .tag
.punctuation}[`header`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}
[`<`{.language-html}]{.token .tag
.punctuation}[`button`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`rel`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`prev`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} is defined
to `float: right;` allowing a close icon to be top aligned with a title.

**🗓️ Thank You for Registering!**

We're excited to have you join us for our upcoming event. Please arrive
at the museum on time to check in and get started.

- Date: Saturday, April 15
- Time: 10:00am - 12:00pm

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<dialog open>
  <article>
    <header>
      <button aria-label="Close" rel="prev"></button>
      <p>
        <strong>🗓️ Thank You for Registering!</strong>
      </p>
    </header>
    <p>
      We're excited to have you join us for our
      upcoming event. Please arrive at the museum 
      on time to check in and get started.
    </p>
    <ul>
      <li>Date: Saturday, April 15</li>
      <li>Time: 10:00am - 12:00pm</li>
    </ul>
  </article>
</dialog>
```

Inside [`<`{.language-html}]{.token .tag
.punctuation}[`footer`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}, the content is
right aligned by default.

## Confirm Your Membership

Thank you for signing up for a membership! Please review the membership
details below:

- Membership: Individual
- Price: \$10

Cancel

Confirm

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<dialog open>
  <article>
    <h2>Confirm Your Membership</h2>
    <p>
      Thank you for signing up for a membership!
      Please review the membership details below:
    </p>
    <ul>
      <li>Membership: Individual</li>
      <li>Price: $10</li>
    </ul>
    <footer>
      <button class="secondary">
        Cancel
      </button>
      <button>Confirm</button>
    </footer>
  </article>
</dialog>
```

## Demo[\#](#demo){#demo .secondary tabindex="-1"}

Toggle a modal by clicking the button below.

Open modal

Pico does not include JavaScript code. You need to implement your JS to
interact with modals.

As a starting point, you can look at the
[HTMLDialogElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement){rel="noopener noreferrer"
target="_blank"} or the advanced examples below:

- [Vanilla
  JavaScript](https://codesandbox.io/embed/4mrnhq?view=Editor+%2B+Preview&module=%2Fjs%2Fmodal.js){rel="noopener noreferrer"
  target="_blank"}
- [React](https://codesandbox.io/p/devbox/github/picocss/examples/tree/master/v2-react-color-schemes-and-modal?embed=1&file=%2Fsrc%2Fcomponents%2FModal.js){rel="noopener noreferrer"
  target="_blank"}

To open a modal, add the `open` attribute to
the[`<`{.language-html}]{.token .tag
.punctuation}[`dialog`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} container.

## Utilities[\#](#utilities){#utilities .secondary tabindex="-1"}

Modals come with 3 utility classes.

These classes are not available in the [class-less
version](/docs/classless){discover="true"}.

`.modal-is-open` prevents any scrolling and interactions below the
modal.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!doctype html>
<html class="modal-is-open">
  ...
</html>
```

`.modal-is-opening` brings an opening animation.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!doctype html>
<html class="modal-is-open modal-is-opening">
  ...
</html>
```

`.modal-is-closing` brings a closing animation.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<!doctype html>
<html class="modal-is-open modal-is-closing">
  ...
</html>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.modal.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Nav

The essential navbar component in pure semantic HTML.

Content

- [Syntax](/docs/nav){.secondary discover="true"}
- [Link variants](/docs/nav#link-variants){.secondary discover="true"}
- [Buttons](/docs/nav#buttons){.secondary discover="true"}
- [Dropdowns](/docs/nav#dropdowns){.secondary discover="true"}
- [Vertical stacking](/docs/nav#vertical-stacking){.secondary
  discover="true"}
- [Breadcrumb](/docs/nav#breadcrumb){.secondary discover="true"}
- [Overflow](/docs/nav#overflow){.secondary discover="true"}

- **Acme Corp**

<!-- -->

- [About](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}
- [Products](/docs/nav){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#">About</a></li>
    <li><a href="#">Services</a></li>
    <li><a href="#">Products</a></li>
  </ul>
</nav>
```

[`<`{.language-html}]{.token .tag
.punctuation}[`ul`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} are automatically
distributed horizontally.

[`<`{.language-html}]{.token .tag
.punctuation}[`li`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} are unstyled and
inlined.

[`<`{.language-html}]{.token .tag
.punctuation}[`a`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} are underlined only
on `:hover`.

## Link variants[\#](#link-variants){#link-variants .secondary tabindex="-1"}

You can use `.secondary`, `.contrast`, and `.outline` classes (not
available in the [class-less
version](/docs/classless){discover="true"}).

- **Acme Corp**

<!-- -->

- [About](/docs/nav){.contrast discover="true"}
- [Services](/docs/nav){.contrast discover="true"}
- [Products](/docs/nav){.contrast discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#" class="contrast">About</a></li>
    <li><a href="#" class="contrast">Services</a></li>
    <li><a href="#" class="contrast">Products</a></li>
  </ul>
</nav>
```

  aria-label="Menu" discover="true"}

<!-- -->

- **Acme Corp**

<!-- -->

  aria-label="Twitter" discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><a href="#" class="secondary">...</a></li>
  </ul>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#" class="secondary">...</a></li>
  </ul>
</nav>
```

## Buttons[\#](#buttons){#buttons .secondary tabindex="-1"}

You can use [`<`{.language-html}]{.token .tag
.punctuation}[`button`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} inside
[`<`{.language-html}]{.token .tag
.punctuation}[`li`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

Button sizes automatically match link size and margin.

- **Acme Corp**

<!-- -->

- [About](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}
- Products

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#">About</a></li>
    <li><a href="#">Services</a></li>
    <li><button class="secondary">Products</button></li>
  </ul>
</nav>
```

## Dropdowns[\#](#dropdowns){#dropdowns .secondary tabindex="-1"}

You can use [dropdowns](/docs/dropdown){discover="true"} inside Nav.

- **Acme Corp**

<!-- -->

- [Services](/docs/nav){.secondary discover="true"}
- Account
  - [Profile](/docs/nav){discover="true"}
  - [Settings](/docs/nav){discover="true"}
  - [Security](/docs/nav){discover="true"}
  - [Logout](/docs/nav){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav>
  <ul>
    <li><strong>Acme Corp</strong></li>
  </ul>
  <ul>
    <li><a href="#" class="secondary">Services</a></li>
    <li>
      <details class="dropdown">
        <summary>
          Account
        </summary>
        <ul dir="rtl">
          <li><a href="#">Profile</a></li>
          <li><a href="#">Settings</a></li>
          <li><a href="#">Security</a></li>
          <li><a href="#">Logout</a></li>
        </ul>
      </details>
    </li>
  </ul>
</nav>
```

## Vertical stacking[\#](#vertical-stacking){#vertical-stacking .secondary tabindex="-1"}

Inside [`<`{.language-html}]{.token .tag
.punctuation}[`aside`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}, navs items are
stacked vertically.

- [About](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}
- [Products](/docs/nav){discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<aside>
  <nav>
    <ul>
      <li><a href="#">About</a></li>
      <li><a href="#">Services</a></li>
      <li><a href="#">Products</a></li>
    </ul>
  </nav>
</aside>
```

## Breadcrumb[\#](#breadcrumb){#breadcrumb .secondary tabindex="-1"}

With [`<`{.language-html}]{.token .tag
.punctuation}[`nav`{.language-html}]{.token
.tag}[` `{.language-html}]{.token
.tag}[`aria-label`{.language-html}]{.token .tag
.attr-name}[`=`{.language-html}]{.token .tag .attr-value .punctuation
.attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`breadcrumb`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation}, you can
turn a nav into a breadcrumb.

- [Home](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}
- Design

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav aria-label="breadcrumb">
  <ul>
    <li><a href="#">Home</a></li>
    <li><a href="#">Services</a></li>
    <li>Design</li>
  </ul>
</nav>
```

You can change the divider with a local CSS custom property
`--pico-nav-breadcrumb-divider`.

- [Home](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}
- Design

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<nav
  aria-label="breadcrumb"
  style="--pico-nav-breadcrumb-divider: '✨';"
>
  <ul>
    <li><a href="#">Home</a></li>
    <li><a href="#">Services</a></li>
    <li>Design</li>
  </ul>
</nav>
```

## Overflow[\#](#overflow){#overflow .secondary tabindex="-1"}

The [`<`{.language-html}]{.token .tag
.punctuation}[`nav`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} component uses
[`overflow`{.language-css}]{.token .property}[`:`{.language-css}]{.token
.punctuation}` visible`{.language-css}[`;`{.language-css}]{.token
.punctuation} on the container and negative margins on children to
provide a nice `::focus-visible` style for links on keyboard navigation
while keeping the content aligned horizontally.

- [About](/docs/nav){discover="true"}
- [Services](/docs/nav){discover="true"}

<!-- -->

- [Products](/docs/nav){discover="true"}

<!-- -->

- [About](/docs/nav){.focused discover="true"}
- [Services](/docs/nav){discover="true"}

<!-- -->

- [Products](/docs/nav){.focused discover="true"}

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.nav.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Progress

The progress bar element in pure HTML, without JavaScript.

Content

- [Syntax](/docs/progress){.secondary discover="true"}
- [Indeterminate](/docs/progress#indeterminate){.secondary
  discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<progress value="45" max="100" />
```

## Indeterminate[\#](#indeterminate){#indeterminate .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<progress />
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.progress.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Components

# Tooltip

Enable tooltips everywhere, without JavaScript.

Content

- [Syntax](/docs/tooltip){.secondary discover="true"}
- [Placement](/docs/tooltip#placement){.secondary discover="true"}

Tooltip on a [link](/docs/tooltip){tooltip="Tooltip" discover="true"}

Tooltip on *inline element*

Tooltip on a button

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<p>Tooltip on a <a href="#" data-tooltip="Tooltip">link</a></p>
<p>Tooltip on <em data-tooltip="Tooltip">inline element</em></p>
<p><button data-tooltip="Tooltip">Tooltip on a button</button></p>
```

## Placement[\#](#placement){#placement .secondary tabindex="-1"}

The tooltip is displayed on top by default but you can change it with
the `data-placement` attribute.

Top

Right

Bottom

Left

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<button data-tooltip="Top">Top</button>
<button data-tooltip="Right" data-placement="right">Right</button>
<button data-tooltip="Bottom" data-placement="bottom">Bottom</button>
<button data-tooltip="Left" data-placement="left">Left</button>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.tooltip.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

Top

Right

Bottom

Left
