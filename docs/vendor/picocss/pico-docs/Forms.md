  discover="true"}
- Forms

# Forms overview

All form elements are fully responsive with pure semantic HTML, enabling
forms to scale gracefully across devices and viewports.

Content

- [Introduction](/docs/forms){.secondary discover="true"}
- [Helper text](/docs/forms#helper-text){.secondary discover="true"}
- [Usage with grid](/docs/forms#usage-with-grid){.secondary
  discover="true"}
- [Usage with group](/docs/forms#usage-with-group){.secondary
  discover="true"}

Inputs are [`width`{.language-css}]{.token
.property}[`:`{.language-css}]{.token
.punctuation}` 100%`{.language-css}[`;`{.language-css}]{.token
.punctuation} by default and are the same size as the buttons to build
consistent forms.

First nameEmail

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  <fieldset>
    <label>
      First name
      <input
        name="first_name"
        placeholder="First name"
        autocomplete="given-name"
      />
    </label>
    <label>
      Email
      <input
        type="email"
        name="email"
        placeholder="Email"
        autocomplete="email"
      />
    </label>
  </fieldset>

  <input
    type="submit"
    value="Subscribe"
  />
</form>
```

[`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} can be inside or
outside [`<`{.language-html}]{.token .tag
.punctuation}[`label`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation}.

First nameEmail

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  
  <!-- Input inside label -->
  <label>
    First name
    <input
      name="first_name"
      placeholder="First name"
      autocomplete="given-name"
    />
  </label>

  <!-- Input outside label -->
  <label for="email">Email</label>
  <input
    type="email"
    id="email"
    placeholder="Email"
    autocomplete="email"
  />

</form>
```

## Helper text[\#](#helper-text){#helper-text .secondary tabindex="-1"}

[`<`{.language-html}]{.token .tag
.punctuation}[`small`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} below form elements
are muted and act as helper texts.

[We'll never share your email with anyone else.]{.small}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="email"
  name="email"
  placeholder="Email"
  autoComplete="email"
  aria-label="Email"
  aria-describedby="email-helper"
/>
<small id="email-helper">
  We'll never share your email with anyone else.
</small>
```

## Usage with grid[\#](#usage-with-grid){#usage-with-grid .secondary tabindex="-1"}

You can use `.grid` inside a form. See
[Grid](/docs/grid){discover="true"}.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  <fieldset class="grid">
    <input 
      name="login"
      placeholder="Login"
      aria-label="Login"
      autocomplete="username"
    />
    <input
      type="password"
      name="password"
      placeholder="Password"
      aria-label="Password"
      autocomplete="current-password"
    />
    <input
      type="submit"
      value="Log in"
    />
  </fieldset>
</form>
```

## Usage with group[\#](#usage-with-group){#usage-with-group .secondary tabindex="-1"}

You can use `role="group"` with form elements. See
[Group](/docs/group){discover="true"}.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<form>
  <fieldset role="group">
    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      autocomplete="email"
    />
    <input type="submit" value="Subscribe" />
  </fieldset>
</form>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms._index.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Input

All input types are consistently styled and come with validation states.

Content

- [Syntax](/docs/forms/input){.secondary discover="true"}
- [Datetime](/docs/forms/input#datetime){.secondary discover="true"}
- [Search](/docs/forms/input#search){.secondary discover="true"}
- [Color](/docs/forms/input#color){.secondary discover="true"}
- [File](/docs/forms/input#file){.secondary discover="true"}
- [Disabled](/docs/forms/input#disabled){.secondary discover="true"}
- [Readonly](/docs/forms/input#readonly){.secondary discover="true"}
- [Validation states](/docs/forms/input#validation-states){.secondary
  discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input type="text" name="text" placeholder="Text" aria-label="Text">
<input type="email" name="email" placeholder="Email" aria-label="Email" autocomplete="email">
<input type="number" name="number" placeholder="Number" aria-label="Number">
<input type="password" name="password" placeholder="Password" aria-label="Password">
<input type="tel" name="tel" placeholder="Tel" aria-label="Tel" autocomplete="tel">
<input type="url" name="url" placeholder="Url" aria-label="Url">
```

## Datetime input[\#](#datetime){#datetime .secondary tabindex="-1"}

Datetime inputs come with an icon.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input type="date" name="date" aria-label="Date">
<input type="datetime-local" name="datetime-local" aria-label="Datetime local">
<input type="month" name="month" aria-label="Month">
<input type="time" name="time" aria-label="Time">
```

## Search input[\#](#search){#search .secondary tabindex="-1"}

`type="search"` comes with a distinctive style.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="search"
  name="search"
  placeholder="Search"
  aria-label="Search"
/>
```

## Color input[\#](#color){#color .secondary tabindex="-1"}

`type="color"` is also consistent with the other input types.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="color"
  value="#ff9500"
  aria-label="Color picker"
>
```

## File input[\#](#file){#file .secondary tabindex="-1"}

Input type file button has a [*secondary* button
style](/docs/button#variants){discover="true"}.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input type="file">
```

## Disabled input[\#](#disabled){#disabled .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="text"
  name="text"
  placeholder="Disabled"
  aria-label="Disabled input"
  disabled
>
```

## Read-only input[\#](#readonly){#readonly .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="text"
  name="text"
  value="Read-only"
  aria-label="Read-only input"
  readonly
>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Validation states are provided with `aria-invalid`.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="text"
  name="valid"
  value="Valid"
  aria-invalid="false"
>

<input
  type="text"
  name="invalid"
  value="Invalid"
  aria-invalid="true"
>
```

Helper texts, defined with [`<`{.language-html}]{.token .tag
.punctuation}[`small`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} below the form
element, inherit the validation state color.

[Looks good!]{.small}[Please provide a valid value!]{.small}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<input
  type="text"
  name="valid"
  value="Valid"
  aria-invalid="false"
  aria-describedby="valid-helper"
>
<small id="valid-helper">Looks good!</small>

<input
  type="text"
  name="invalid"
  value="Invalid"
  aria-invalid="true"
  aria-describedby="invalid-helper"
>
<small id="invalid-helper">
  Please provide a valid value!
</small>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.input.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Textarea

The native [`<`{.language-html}]{.token .tag
.punctuation}[`textarea`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} is styled like the
input for consistency.

Content

- [Syntax](/docs/forms/textarea){.secondary discover="true"}
- [Disabled](/docs/forms/textarea#disabled){.secondary discover="true"}
- [Readonly](/docs/forms/textarea#readonly){.secondary discover="true"}
- [Validation states](/docs/forms/textarea#validation-states){.secondary
  discover="true"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<textarea
  name="bio"
  placeholder="Write a professional short bio..."
  aria-label="Professional short bio"
>
</textarea>
```

## Disabled textarea[\#](#disabled){#disabled .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<textarea name="disabled" disabled>
  Disabled
</textarea>
```

## Read-only textarea[\#](#readonly){#readonly .secondary tabindex="-1"}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<textarea name="read-only" readonly>
  Read-only
</textarea>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Validation states are provided with `aria-invalid`.

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<textarea name="valid" aria-invalid="false">
  Valid
</textarea>

<textarea name="invalid" aria-invalid="true">
  Invalid
</textarea> 
```

Helper texts, defined with [`<`{.language-html}]{.token .tag
.punctuation}[`small`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} below the textarea,
inherit the validation state color.

[Looks good!]{.small}

[Please provide a valid value!]{.small}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<textarea
  name="valid"
  aria-invalid="false"
  aria-describedby="valid-helper"
>
  Valid
</textarea>
<small id="valid-helper">Looks good!</small>

<textarea
  name="invalid"
  aria-invalid="true"
  aria-describedby="invalid-helper"
>
  Invalid
</textarea>
<small id="invalid-helper">
  Please provide a valid value!
</small>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.textarea.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Select

The native [`<`{.language-html}]{.token .tag
.punctuation}[`select`{.language-html}]{.token
.tag}[`>`{.language-html}]{.token .tag .punctuation} is styled like the
input for consistency.

Content

- [Syntax](/docs/forms/select){.secondary discover="true"}
- [Multiple](/docs/forms/select#multiple){.secondary discover="true"}
- [Disabled](/docs/forms/select#disabled){.secondary discover="true"}
- [Validation states](/docs/forms/select#validation-states){.secondary
  discover="true"}
- [Dropdown](/docs/forms/select#dropdown){.secondary discover="true"}

Select your favorite cuisine\...ItalianJapaneseIndianThaiFrench

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<select name="favorite-cuisine" aria-label="Select your favorite cuisine..." required>
  <option selected disabled value="">
    Select your favorite cuisine...
  </option>
  <option>Italian</option>
  <option>Japanese</option>
  <option>Indian</option>
  <option>Thai</option>
  <option>French</option>
</select>
```

## Select multiple[\#](#multiple){#multiple .secondary tabindex="-1"}

Select your favorite snacks\...CheeseFruitsNutsChocolateCrackers

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<select aria-label="Select your favorite snacks..." multiple size="6">
  <option disabled>
    Select your favorite snacks...
  </option>
  <option>Cheese</option>
  <option selected>Fruits</option>
  <option selected>Nuts</option>
  <option>Chocolate</option>
  <option>Crackers</option>
</select>
```

## Disabled select[\#](#disabled){#disabled .secondary tabindex="-1"}

Select a meal type\...

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<select name="meal-type" aria-label="Select a meal type..." disabled>
  <option>Select a meal type...</option>
  <option>...</option>
</select>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Validation states are provided with `aria-invalid`.

Select your favorite pizza topping\...PepperoniMushroomsOnionsGreen
PeppersOlives[Great choice!]{.small}Select your favorite pizza
topping\...PepperoniMushroomsOnionsGreen PeppersOlives[Please select
your favorite pizza topping!]{.small}

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<select aria-invalid="false">
  ...
</select>
<small>Great choice!</small>

<select required aria-invalid="true">
  ...
</select>
<small>
  Please select your favorite pizza topping!
</small>
```

## Dropdown[\#](#dropdown){#dropdown .secondary tabindex="-1"}

The dropdown component allows you to build a custom select with the same
style as the native select. See
[Dropdown](/docs/dropdown){discover="true"}.

Select your favorite French dessert\...

- Crème brûlée
- Macarons
- Tarte tatin
- Éclair

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.select.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Checkboxes

The native [`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`checkbox`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} with a
custom and responsive style.

Content

- [Syntax](/docs/forms/checkboxes){.secondary discover="true"}
- [Horizontal
  stacking](/docs/forms/checkboxes#horizontal-stacking){.secondary
  discover="true"}
- [Indeterminate](/docs/forms/checkboxes#indeterminate){.secondary
  discover="true"}
- [Validation
  states](/docs/forms/checkboxes#validation-states){.secondary
  discover="true"}

Language preferences:

English

French

Mandarin

Thai

Dothraki

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<fieldset>
  <legend>Language preferences:</legend>
  <label>
    <input type="checkbox" name="english" checked />
    English
  </label>
  <label>
    <input type="checkbox" name="french" checked />
    French
  </label>
  <label>
    <input type="checkbox" name="mandarin" />
    Mandarin
  </label>
  <label>
    <input type="checkbox" name="thai" />
    Thai
  </label>
  <label aria-disabled="true">
    <input type="checkbox" name="dothraki" disabled />
    Dothraki
  </label>
</fieldset>
```

## Horizontal stacking[\#](#horizontal-stacking){#horizontal-stacking .secondary tabindex="-1"}

Language preferences:

Hindi

Swahili

Na\'vi

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<fieldset>
  <legend>Language preferences:</legend>
  <input type="checkbox" id="hindi" name="hindi" checked />
  <label htmlFor="hindi">Hindi</label>
  <input type="checkbox" id="swahili" name="swahili" />
  <label htmlFor="swahili">Swahili</label>
  <input type="checkbox" id="navi" name="navi" disabled />
  <label htmlFor="navi" aria-disabled="true">Na'vi</label>
</fieldset>
```

## Indeterminate[\#](#indeterminate){#indeterminate .secondary tabindex="-1"}

You can change a checkbox to an indeterminate state by setting the
`indeterminate` property to `true`.

Indeterminate

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<label>
  <input type="checkbox" id="indeterminate" name="indeterminate" />
  Indeterminate
</label>

<script>
  const checkbox = document.querySelector('#indeterminate');
  checkbox.indeterminate = true;
</script>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Validation states are provided with `aria-invalid`.

Valid

Invalid

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<label>
  <input type="checkbox" name="valid" aria-invalid="false" />
  Valid
</label>

<label>
  <input type="checkbox" name="invalid" aria-invalid="true" />
  Invalid
</label>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.checkboxes.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Radios

The native [`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`radio`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation} with a
custom and responsive style.

Content

- [Syntax](/docs/forms/radios){.secondary discover="true"}
- [Horizontal
  stacking](/docs/forms/radios#horizontal-stacking){.secondary
  discover="true"}
- [Validation states](/docs/forms/radios#validation-states){.secondary
  discover="true"}

Language preference:EnglishFrenchMandarinThaiDothraki

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<fieldset>
  <legend>Language preference:</legend>
  <label>
    <input type="radio" name="language" checked />
    English
  </label>
  <label>
    <input type="radio" name="language" />
    French
  </label>
  <label>
    <input type="radio" name="language" />
    Mandarin
  </label>
  <label>
    <input type="radio" name="language" />
    Thai
  </label>
  <label aria-disabled="true">
    <input type="radio" name="language" disabled />
    Dothraki
  </label>
</fieldset>
```

## Horizontal stacking[\#](#horizontal-stacking){#horizontal-stacking .secondary tabindex="-1"}

Second language:HindiSwahiliNa\'vi

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<fieldset>
  <legend>Second language:</legend>
  <input type="radio" id="hindi" name="second-language" checked />
  <label htmlFor="hindi">Hindi</label>
  <input type="radio" id="swahili" name="second-language" />
  <label htmlFor="swahili">Swahili</label>
  <input type="radio" id="navi" name="second-language" disabled />
  <label htmlFor="navi" aria-disabled="true">Na'vi</label>
</fieldset>
```

## Validation states[\#](#validation-states){#validation-states .secondary tabindex="-1"}

Validation states are provided with `aria-invalid`.

ValidInvalid

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<fieldset>
  <label>
    <input type="radio" name="validation-states" aria-invalid="false" />
    Valid
  </label>

  <label>
    <input type="radio" name="validation-states" aria-invalid="true" />
    Invalid
  </label>
</fieldset>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.radios.jsx){.secondary
rel="noopener noreferrer" target="_blank"}

  discover="true"}
- Forms

# Range

Create a slider control with [`<`{.language-html}]{.token .tag
.punctuation}[`input`{.language-html}]{.token
.tag}[` `{.language-html}]{.token .tag}[`type`{.language-html}]{.token
.tag .attr-name}[`=`{.language-html}]{.token .tag .attr-value
.punctuation .attr-equals}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`range`{.language-html}]{.token .tag
.attr-value}[`"`{.language-html}]{.token .tag .attr-value
.punctuation}[`>`{.language-html}]{.token .tag .punctuation}.

BrightnessContrast

tabindex="-1" aria-label="Copy code" tooltip="Copy to clipboard"
placement="left" discover="true"}

``` prismjs
<label>
  Brightness
  <input type="range" />
</label>

<label>
  Contrast
  <input type="range" value="40" />
</label>
```

this page on
GitHub]{.small}](https://github.com/picocss/picocss.com/blob/main/app/routes/docs.forms.range.jsx){.secondary
rel="noopener noreferrer" target="_blank"}
