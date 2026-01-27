# HTML element events (overview)

There isn’t a single exhaustive list for a generic browser element: `addEventListener()` accepts any string, but only event types supported by that **specific element/interface** (and browser/version) will ever fire.

Below is a comprehensive, practical set of **standard event types you can listen for on elements**, grouped by category. Some only fire on specific element types like media or form controls.

## Pointer & Touch
- Pointer: `pointerover`, `pointerenter`, `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `pointerout`, `pointerleave`, `gotpointercapture`, `lostpointercapture`, `pointerrawupdate`
- Touch: `touchstart`, `touchmove`, `touchend`, `touchcancel`

## Mouse & Wheel
- `click`, `dblclick`, `auxclick`, `contextmenu`, `mousedown`, `mouseup`, `mousemove`, `mouseover`, `mouseout`, `mouseenter`, `mouseleave`, `wheel`

## Keyboard & Composition
- `keydown`, `keyup`, `keypress` (deprecated)
- `compositionstart`, `compositionupdate`, `compositionend`

## Focus
- `focus`, `blur`, `focusin`, `focusout`

## Input & Forms
- `beforeinput`, `input`, `change`, `submit`, `reset`, `invalid`, `select`, `formdata`

## Clipboard
- `copy`, `cut`, `paste`

## Drag & Drop
- `dragstart`, `drag`, `dragend`, `dragenter`, `dragleave`, `dragover`, `drop`

## Media (HTMLMediaElement, etc.)
- `loadstart`, `progress`, `suspend`, `abort`, `error`, `loadedmetadata`, `loadeddata`, `canplay`, `canplaythrough`, `play`, `playing`, `pause`, `timeupdate`, `ended`, `durationchange`, `ratechange`, `volumechange`, `seeking`, `seeked`, `stalled`, `emptied`, `waiting`

## Animation
- `animationstart`, `animationend`, `animationiteration`, `animationcancel`

## Transition
- `transitionrun`, `transitionstart`, `transitionend`, `transitioncancel`
