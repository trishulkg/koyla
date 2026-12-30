---
name: Koyla
description: One photograph of dum biryani, cooked by the scroll.
colors:
  wood: "#dcc6a6"
  char: "#140c07"
  ink: "#1d130b"
  cream: "#f5e9d5"
  cream-dim: "#d9c6a8"
  saffron: "#f2a516"
  saffron-hi: "#ffbb36"
  ember-light: "#ff963c"
typography:
  display:
    fontFamily: "Anek Latin, Arial Narrow, sans-serif"
    fontSize: "clamp(2.9rem, 5vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 82"
  headline:
    fontFamily: "Anek Latin, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 78"
  scene:
    fontFamily: "Anek Latin, Arial Narrow, sans-serif"
    fontWeight: 800
    lineHeight: 0.78
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  numeral:
    fontFamily: "Anek Latin, Arial Narrow, sans-serif"
    fontSize: "clamp(4rem, 8vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.03em"
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 80"
  title:
    fontFamily: "Anek Latin, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.05
    fontVariation: "'wdth' 85"
  body:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  focus: "4px"
  card: "1rem"
  pill: "999px"
  disc: "50%"
spacing:
  pad: "clamp(1.25rem, 4vw, 3.5rem)"
  section-top: "clamp(5rem, 14vw, 10rem)"
  section-bottom: "clamp(4rem, 10vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: ".85rem 1.7rem .75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.saffron-hi}"
    textColor: "{colors.ink}"
  button-primary-large:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "1rem 2.2rem .9rem"
    height: "3.75rem"
  header-order:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: ".72rem 1.15rem .62rem"
  header-order-dark:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.char}"
  header-order-hover:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
  step-chip:
    backgroundColor: "rgba(20, 12, 7, .78)"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0 .78rem"
    height: "2.4rem"
  step-chip-active:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
    padding: "0 1.05rem"
  toast:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: ".95rem 1.2rem .85rem"
    width: "min(30rem, calc(100vw - 2rem))"
---

# Design System: Koyla

## Overview

**Creative North Star: "The Cook's Hand"**

One photograph is the stage and the scroll is the cook's hand. Everything on the page is either the scene itself (pale wood, steel handi, rice, coal light) or a thin layer of chrome laid over it, and the chrome takes its colour from whatever the scene is doing: ink on daylight wood, cream once the kitchen goes dark. Nothing cuts away from the scene; type is set into it, light falls across it, and the pot comes apart inside it.

The world runs from daylight to char. Its materials are the photo's own: pale wood for the opening ground, char-black for the dark kitchen, a warm ember light that exists only as light (radial glows and drifting sparks, never a fill), and saffron as the one colour a visitor can press. Type is condensed and heavy like hand-painted dhaba signage, sitting on a quiet, warm Hind body. The only rejected path recorded here is the one the direction refused: the category default of hero image, menu grid and testimonials.

**Key Characteristics:**
- One full-bleed photograph per page, carried through every state rather than swapped.
- Chrome colour follows the stage: ink over wood, cream over char.
- Saffron is the single action colour; every pressable primary is a saffron pill with ink text.
- Condensed, extra-bold Anek Latin for every display role, tight leading (0.78 to 0.9).
- Thin cream leader lines, not boxes or cards, label things inside the scene.

## Colors

A warm, low-chroma ground running from daylight wood to char, with one saturated saffron for action and an ember glow that lives only as light.

### Primary
- **Saffron** (#f2a516): The single action colour. Primary buttons, the active step chip, the close-section price, selection highlight and focus ring. Always carries ink text.
- **Saffron Bright** (#ffbb36): Hover state of saffron controls only.

### Neutral
- **Pale Wood** (#dcc6a6): The daylight stage ground, sampled from the photograph; also the start colour the stage blends from on its way to char.
- **Char** (#140c07): The dark kitchen and the page body; close section, footer, browser theme colour.
- **Ink** (#1d130b): Text and dark pills over the wood stage; text on saffron and cream surfaces.
- **Cream** (#f5e9d5): Text over char; the light pill in the dark header; toast surface.
- **Dim Cream** (#d9c6a8): Secondary text over char (captions, price notes, layer descriptions, footer).

### Light
- **Ember Light** (#ff963c): Exists only as light: the low-alpha radial spotlight over the pot (rgba(255, 150, 60, .10)) and the drifting sparks on the canvas. Never a fill, border or text colour.

### Named Rules
**The One Saffron Rule.** Saffron marks what can be pressed or what is current, nothing else. If a saffron element cannot be clicked and is not the active step or the price on the order block, it is wrong.

**The Stage Sets the Ink Rule.** Chrome over the stage takes its colour from the stage's state: ink while the ground is wood, cream once it is char. Never fix chrome to one colour over a stage that changes.

**The Masala Stays in the Photo Rule.** The reds and browns of the food belong to the photograph. Interface colour never borrows them.

## Typography

**Display Font:** Anek Latin (variable, weight 100 to 800, width 75% to 125%), falling back to Arial Narrow. Used condensed (75% to 90% width) and heavy (700 to 800), like painted signage.
**Body Font:** Hind (400, 600), falling back to system-ui. A warm, plain reading face that keeps out of the display's way.

### Hierarchy
- **Scene** (800, fitted by script to the scene, 0.78, -0.02em, uppercase, 75% width): The words set into the photograph behind the pot. The only uppercase setting in the system.
- **Display** (800, clamp(2.9rem, 5vw, 5rem), 0.9, -0.025em, 82% width, balanced wrap): The page's one h1.
- **Headline** (800, clamp(3rem, 7vw, 6rem), 0.86, -0.03em, 78% width, balanced wrap): Story and close-section h2s; the exploded-view h2 steps down to clamp(2.4rem, 4.4vw, 4.2rem).
- **Numeral** (800, clamp(4rem, 8vw, 6rem), 0.85, -0.03em, 80% width, tabular): The price. The rupee sign sits at 600 weight, 0.62em, raised 0.38em.
- **Title** (700, 1.35rem, 1.05, 85% width): Exploded-layer labels; the brand wordmark uses the same voice at 1.7rem and 88% width.
- **Body** (400, 1.0625rem, 1.55): Running copy, kept to 30 to 44ch.
- **Label** (600, 1.05rem, 1): Buttons, the header order pill, the credits summary.

**The Condensed Voice Rule.** Every display role is Anek Latin at 800 or 700 weight and under 90% width, with negative tracking. Never set a display line in Hind, at regular width, or with positive tracking.

## Layout

The page is one sticky stage followed by a short close. The story section is 760svh tall with a 100svh sticky stage inside it; scroll progress drives the scene, never section breaks. Copy blocks are absolutely positioned over the stage, inset by the page pad (clamp(1.25rem, 4vw, 3.5rem)) and sized with min() against the viewport: hero copy min(34rem, 38vw) at upper right, captions and price at lower left, story headlines at upper left.

After the story the close section runs in normal flow on char with generous vertical padding (section-top and section-bottom tokens) and a 46rem measure. The footer is a single wrapped flex row under a hairline.

Breakpoints are by shape, not width: the phone layout triggers at `max-aspect-ratio: 4/5`, moving hero copy to full width below the step rail and relocating the exploded stack to the lower left. A secondary `max-width: 380px` tightens inactive step chips. Fixed chrome respects `env(safe-area-inset-*)`.

## Elevation & Depth

Depth comes from light and photography first, shadows second. The dark kitchen is a pair of radial gradients over the photo (a faint ember spotlight and a heavy vignette), plus an edge vignette into char. The exploded view uses real 3D (1400px perspective, preserve-3d layers) with inset shading on each disc.

Controls carry soft, warm, downward ambient shadows; nothing is hard-edged or offset.

**Shadow Vocabulary:**
- `0 .5rem 1.4rem -.6rem rgba(20, 12, 7, .55)`: Primary pill at rest; lifts to `0 .9rem 1.8rem -.7rem rgba(20, 12, 7, .6)` with a 2px rise on hover.
- `0 .4rem 1rem -.5rem rgba(20, 12, 7, .5)`: Header order pill.
- `0 1rem 2.5rem -1rem rgba(0, 0, 0, .6)`: Toast.
- `inset 0 0 0 1px rgba(255, 235, 200, .12), inset 0 -2.2rem 3rem -1rem rgba(10, 5, 2, .55)`: Exploded layer disc faces.
- `0 .1em .5em rgba(10, 5, 2, .5)`: Text shadow on cream headlines over the dark photo.

**The Light Is the Lighting Rule.** Darkness and glow are made by gradients and the canvas over the photograph, never by swapping in a different image or a flat dark fill.

## Shapes

Two shapes do almost all the work: the full pill (999px) for every control and step chip, and the disc (50%) for the exploded layers. The toast is the one soft rectangle (1rem radius). Focus rings take a 4px radius. Borders are hairlines in cream at low alpha (0.12 to 0.14) on dark chips and the footer rule. The leader line is a 1px gradient from 10% to 80% cream.

## Components

### Buttons
Warm, round and lifted; the only saturated thing a visitor touches.
- **Primary** (saffron pill, ink text, label type, min-height 3.25rem, padding .85rem 1.7rem .75rem): Hover goes to saffron bright, rises 2px and deepens its shadow; active returns to rest. On phones: min-height 3rem, padding .8rem 1.4rem .7rem, 1rem type.
- **Large primary** (min-height 3.75rem, padding 1rem 2.2rem .9rem, 1.15rem type): The close-section order button.
- **Header order pill** (ink with cream text over the wood stage, cream with char text once the stage is dark; padding .72rem 1.15rem .62rem, 600 .95rem Hind): Hover goes saffron with ink text in either state.
- **Text link** (600 weight, 1.5px underline, inline 1rem stroked arrow): The secondary action beside a primary pill.

### Step rail
A row of pill chips fixed under the header, one per story step. Rest: 2.4rem tall, translucent char (rgba(20, 12, 7, .78)) with a cream hairline, cream numeral in Anek Latin 700. Current (`aria-current="step"`): saffron with ink text, wider padding, and the step name slides open beside the numeral. Hover on a resting chip deepens the char to .95 alpha. The rail fades out once the story ends.

### Layer labels (signature)
Inside the exploded view, each layer gets a thin cream leader line (3.8rem, 2rem on phones) running into a title-type name and a dim-cream body-size description at .92rem. On phones the descriptions drop and names shrink to 1.1rem.

### Toast
Cream card (1rem radius) with ink text, fixed bottom centre, max 30rem wide, rising 1rem into place. Used for the honest demo notice; `role="status"`.

### Focus
2px saffron outline, 3px offset, 4px radius, on every focusable element.

## Do's and Don'ts

### Do:
- **Do** keep one photograph as the stage and change it with light, camera and type, not with cuts.
- **Do** make every primary action a saffron (#f2a516) pill with ink (#1d130b) text, going to #ffbb36 on hover.
- **Do** switch chrome from ink to cream when the stage turns from wood to char.
- **Do** set every display line in Anek Latin at 700 to 800 weight, 75% to 90% width, with negative tracking.
- **Do** label things inside the scene with thin cream leader lines and Title type, not boxes.
- **Do** use soft, warm, downward shadows (for example `0 .5rem 1.4rem -.6rem rgba(20, 12, 7, .55)`) on pills and the toast.
- **Do** keep ember (#ff963c) as light only: low-alpha radial glow and canvas sparks.

### Don't:
- **Don't** use the category default of a hero image, menu grid and testimonials.
- **Don't** use saffron on anything that cannot be pressed and is not the current step or the order price.
- **Don't** use masala reds from the food as interface colours.
- **Don't** use hard offset shadows or square-cornered controls; controls are pills.
- **Don't** set display type in Hind, at regular width, or uppercase outside the in-scene Scene role.
- **Don't** darken the stage with a flat fill or a swapped image; darkness is gradient light over the same photo.
