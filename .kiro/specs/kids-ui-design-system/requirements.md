# Requirements Document

## Introduction

This spec defines a global UI design system for the kids educational Angular 16 app. The design system extracts and formalises the visual language, animation patterns, and component architecture pioneered in the `number-add` screen — animated pastel gradients, floating bubble particles, emoji mascots, frosted-glass score bar, bouncy 3D-press buttons, confetti, celebration/wrong banners, progress dots, streak/level pills, and full mobile responsiveness via `clamp()` and breakpoints — so that every new screen built across Mathematics, English, and General Awareness modules shares the same look, feel, and behaviour without duplicating code.

---

## Glossary

- **Design_System**: The collection of SCSS design tokens, shared CSS utility classes, global keyframe animations, and reusable Angular components defined by this spec.
- **Token**: A named CSS custom property (variable) that encodes a single design decision (colour, font size, spacing, radius, shadow, etc.).
- **Game_Shell**: The reusable Angular component that provides the animated pastel-gradient background, floating bubble particles, and fixed emoji mascot positions.
- **Score_Bar**: The reusable Angular component that renders the fixed frosted-glass top bar containing the Back button, score pill, level pill, and optional streak pill.
- **Choice_Button**: The reusable Angular component that renders a large square tap target with 3D-press shadow, idle hover lift, correct-bounce state, and wrong-shake state.
- **Celebration_Overlay**: The reusable Angular component that renders the confetti layer and the animated celebration banner, or alternatively the wrong-answer banner.
- **Progress_Dots**: The reusable Angular component that renders a row of progress indicator dots with done and active states.
- **Theme_Token_File**: The SCSS file located at `src/styles/tokens.scss` that declares all CSS custom properties on `:root`.
- **Shared_Animation_File**: The SCSS file located at `src/styles/animations.scss` that declares all shared `@keyframes` and animation utility classes.
- **Shared_Components_Module**: The Angular `SharedModule` that declares and exports all reusable Design_System components.

---

## Requirements

### Requirement 1: Design Token Foundation

**User Story:** As a developer, I want a single source-of-truth for all visual design values, so that changing a colour or radius updates every screen at once.

#### Acceptance Criteria

1. THE Design_System SHALL provide a Theme_Token_File that declares CSS custom properties for the full pastel colour palette (`--color-red`, `--color-orange`, `--color-yellow`, `--color-green`, `--color-blue`, `--color-purple`, `--color-pink`, `--color-teal`), including their darker shadow variants (`--color-red-shadow`, etc.).
2. THE Design_System SHALL declare gradient tokens for the background (`--gradient-bg`), the score pill (`--gradient-score`), the level pill (`--gradient-level`), the streak pill (`--gradient-streak`), and the next button (`--gradient-next`).
3. THE Design_System SHALL declare typography tokens: `--font-family-kids` (Nunito → Comic Sans MS → cursive fallback), `--font-weight-bold` (700), and `--font-weight-black` (900).
4. THE Design_System SHALL declare spacing tokens using a 4 px base scale: `--space-1` (4 px) through `--space-10` (40 px).
5. THE Design_System SHALL declare border-radius tokens: `--radius-pill` (50 px), `--radius-card` (clamped 20–32 px), `--radius-tile` (clamped 14–22 px), `--radius-banner` (24–28 px).
6. THE Design_System SHALL declare responsive font-size tokens using `clamp()` for each text role: `--text-big-num`, `--text-op-sign`, `--text-choice`, `--text-pill`, `--text-banner`, `--text-next-btn`.
7. THE Design_System SHALL declare shadow tokens: `--shadow-card`, `--shadow-pill`, `--shadow-choice-idle`, `--shadow-choice-pressed`, `--shadow-banner`.
8. THE Design_System SHALL declare z-index tokens: `--z-bg` (0), `--z-floater` (1), `--z-content` (2), `--z-score-bar` (10), `--z-confetti` (150), `--z-overlay` (200).
9. WHEN a developer references a Token in any component stylesheet, THE Design_System SHALL resolve the value without requiring additional imports beyond the Theme_Token_File being loaded globally.

---

### Requirement 2: Shared Animation Library

**User Story:** As a developer, I want a library of pre-defined keyframes and animation utility classes, so that I can apply consistent motion to any element without copy-pasting keyframes.

#### Acceptance Criteria

1. THE Shared_Animation_File SHALL declare the following named `@keyframes`: `rise` (bubble float up), `floatY` (emoji vertical bob), `wobbleQ` (question-mark rotation), `numPop` (number tile entry), `correctBounce` (correct answer bounce), `wrongShake` (wrong answer horizontal shake), `confFall` (confetti falling), `pop` (generic scale pop), `pulse` (gentle scale pulse), `cardSlide` (card slide-in from below).
2. THE Shared_Animation_File SHALL provide CSS utility classes (e.g. `.anim-pop`, `.anim-pulse`, `.anim-float-y`, `.anim-wobble`) that apply the corresponding keyframe with sensible default duration, easing, and iteration.
3. WHEN an animation utility class is applied to an element, THE Design_System SHALL use the `animation` shorthand with duration, easing, and fill-mode drawn from design tokens so timing remains consistent across screens.
4. THE Shared_Animation_File SHALL provide Angular `AnimationTriggerMetadata` exports for `cardSlide`, `bannerAnim`, `shakeBanner`, `streakPop`, and `nextBtnAnim` using `cubic-bezier(.34,1.56,.64,1)` spring easing, so they can be imported directly into any component's `animations` array.
5. IF a user has the OS-level `prefers-reduced-motion: reduce` preference set, THEN THE Design_System SHALL disable all non-essential looping animations (bubbles, floaters, pulse) while keeping enter/exit transitions intact.

---

### Requirement 3: Game Shell Component

**User Story:** As a developer, I want a `GameShellComponent` that I can wrap any game screen with, so that every screen automatically gets the animated background, bubbles, and emoji mascots.

#### Acceptance Criteria

1. THE Game_Shell SHALL render an animated pastel-gradient background (`--gradient-bg`) that fills the full viewport using the `background` Token value.
2. THE Game_Shell SHALL generate and animate a configurable number of floating bubble particles (default 14) using the `rise` keyframe, with randomised position, size (40–100 px), pastel colour, duration (5–12 s), and delay (0–5 s).
3. THE Game_Shell SHALL accept an `@Input() mascots: string[]` array of emoji characters and render each as a fixed-position floater using the `floatY` keyframe with staggered animation delays.
4. THE Game_Shell SHALL provide a named `<ng-content>` slot so page-specific content is projected inside the shell layout.
5. WHERE `mascots` input is empty or omitted, THE Game_Shell SHALL render no floater elements.
6. WHEN the viewport width is ≤ 360 px, THE Game_Shell SHALL hide excess floaters beyond the first two to reduce visual clutter.
7. WHEN the viewport is in landscape orientation and height ≤ 500 px, THE Game_Shell SHALL hide all floaters.
8. THE Game_Shell SHALL set the `font-family` to `--font-family-kids` on its host element so all projected content inherits the correct typeface.

---

### Requirement 4: Score Bar Component

**User Story:** As a developer, I want a `ScoreBarComponent` I can drop into any game screen, so that it consistently renders the frosted-glass top bar with back button, score, level, and streak.

#### Acceptance Criteria

1. THE Score_Bar SHALL render a fixed-position bar at the top of the viewport using `backdrop-filter: blur(10px)` and `background: rgba(255,255,255,0.55)` for the frosted-glass effect.
2. THE Score_Bar SHALL render a Back button that emits an `@Output() backClick` event when activated, so the parent component handles navigation.
3. THE Score_Bar SHALL accept `@Input() score: number` and render it inside a gradient score pill styled with `--gradient-score`.
4. THE Score_Bar SHALL accept `@Input() level: number` and render it inside a gradient level pill styled with `--gradient-level`.
5. THE Score_Bar SHALL accept `@Input() streak: number` and render the streak pill only when `streak >= 2`, applying the `streakPop` Angular animation on entry.
6. WHEN the streak pill is visible, THE Score_Bar SHALL apply the `pulse` animation to draw attention.
7. WHEN the viewport width is ≤ 360 px, THE Score_Bar SHALL reduce pill padding and font size to prevent overflow using the responsive Token values.
8. THE Score_Bar SHALL be keyboard and screen-reader accessible: the Back button SHALL have an `aria-label`, and score/level/streak values SHALL have descriptive `aria-label` attributes.

---

### Requirement 5: Choice Button Component

**User Story:** As a developer, I want a `ChoiceButtonComponent` that handles all visual states (idle, correct, wrong, disabled) so I never reimplement 3D-press button logic per screen.

#### Acceptance Criteria

1. THE Choice_Button SHALL accept `@Input() value: any`, `@Input() color: string` (CSS colour token or literal), and `@Input() state: 'idle' | 'correct' | 'wrong' | 'disabled'`.
2. THE Choice_Button SHALL emit `@Output() selected` with the button's `value` when clicked while `state === 'idle'`.
3. WHILE `state === 'idle'`, THE Choice_Button SHALL display a 3D-press shadow (`box-shadow: 0 6px 0 <darker-color>`) and on hover lift by 5 px with an increased shadow.
4. WHILE `state === 'idle'` and the button is pressed (`:active`), THE Choice_Button SHALL translate down 3 px and collapse the bottom shadow to simulate a physical press.
5. WHEN `state` transitions to `'correct'`, THE Choice_Button SHALL apply a green background (`#2f9e44`) and trigger the `correctBounce` animation.
6. WHEN `state` transitions to `'wrong'`, THE Choice_Button SHALL apply a red background (`#e03131`) and trigger the `wrongShake` animation.
7. WHEN `state === 'disabled'`, THE Choice_Button SHALL suppress pointer events and hover/active effects.
8. THE Choice_Button SHALL use `aspect-ratio: 1 / 1` and `flex: 1` so it scales proportionally within a flex row.
9. THE Choice_Button SHALL have `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` for clean mobile interaction.
10. THE Choice_Button SHALL be accessible: it SHALL be a native `<button>` element, have an `aria-label` derived from `value`, and respect `disabled` attribute semantics.

---

### Requirement 6: Celebration Overlay Component

**User Story:** As a developer, I want a `CelebrationOverlayComponent` that handles confetti and banners, so I don't reimplement feedback UI on every screen.

#### Acceptance Criteria

1. THE Celebration_Overlay SHALL accept `@Input() show: boolean`, `@Input() type: 'correct' | 'wrong' | 'none'`, and `@Input() message: string`.
2. WHEN `show` becomes `true` and `type === 'correct'`, THE Celebration_Overlay SHALL render the confetti layer (default 45 pieces) with randomised left position, colour (from the pastel palette Token), size (8–18 px), delay (0–0.6 s), and duration (0.9–1.9 s) using the `confFall` keyframe.
3. WHEN `show` becomes `true` and `type === 'correct'`, THE Celebration_Overlay SHALL display the celebration banner with `--gradient-score` background and the `bannerAnim` Angular animation.
4. WHEN `show` becomes `true` and `type === 'wrong'`, THE Celebration_Overlay SHALL display the wrong-answer banner with a red gradient background and the `shakeBanner` Angular animation.
5. WHEN `show` becomes `false`, THE Celebration_Overlay SHALL trigger the leave animation on the active banner and remove confetti from the DOM.
6. THE Celebration_Overlay SHALL be fixed-positioned over the entire viewport at z-index `--z-overlay` and `pointer-events: none` so it never blocks interaction.
7. THE Celebration_Overlay SHALL accept an `@Input() confettiCount: number` (default 45) so screens can tune density.

---

### Requirement 7: Progress Dots Component

**User Story:** As a developer, I want a `ProgressDotsComponent` so that every game screen can show round progress indicators in a consistent style.

#### Acceptance Criteria

1. THE Progress_Dots SHALL accept `@Input() total: number` (number of dots) and `@Input() activeIndex: number` (zero-based index of the current question).
2. THE Progress_Dots SHALL render `total` dot elements, applying the `.done` style (yellow fill, slight scale) to dots before `activeIndex` and the `.active` style (orange fill, larger scale, coloured border) to the dot at `activeIndex`.
3. WHEN the viewport is in landscape orientation with height ≤ 500 px, THE Progress_Dots SHALL be hidden via CSS to save vertical space.
4. THE Progress_Dots SHALL use `clamp()` for dot dimensions so dots scale proportionally between 10 px (small phones) and 15 px (larger screens).
5. THE Progress_Dots SHALL have `role="progressbar"` and `aria-valuenow` / `aria-valuemax` attributes for accessibility.

---

### Requirement 8: Shared Components Module

**User Story:** As a developer, I want a single Angular module I can import to access all Design_System components, so I don't need to manage individual imports per feature module.

#### Acceptance Criteria

1. THE Shared_Components_Module SHALL declare and export `GameShellComponent`, `ScoreBarComponent`, `ChoiceButtonComponent`, `CelebrationOverlayComponent`, and `ProgressDotsComponent`.
2. THE Shared_Components_Module SHALL import `CommonModule` and `BrowserAnimationsModule` (or `provideAnimations`) so all Design_System components have access to Angular directives and animations.
3. WHEN a feature module imports the Shared_Components_Module, THE feature module SHALL be able to use all Design_System component selectors in its templates without additional imports.
4. THE Shared_Components_Module SHALL be located at `src/app/shared/shared.module.ts`.

---

### Requirement 9: Global Style Integration

**User Story:** As a developer, I want the design tokens and shared animations automatically available in every component without per-file imports, so I don't introduce friction for new screens.

#### Acceptance Criteria

1. THE Design_System SHALL load the Theme_Token_File by adding it to the `styles` array in `angular.json` so CSS custom properties are globally available.
2. THE Design_System SHALL load the Shared_Animation_File globally via `angular.json` alongside the Theme_Token_File.
3. THE Design_System SHALL update `src/styles.css` to import Nunito from Google Fonts so the typeface is available on every screen.
4. WHEN a new component uses `var(--color-red)` or any other Token in its inline stylesheet, THE Design_System SHALL resolve the value without any additional `@import` in that component's CSS file.
5. THE Design_System SHALL preserve all existing styles in `src/styles.css` without removal or regression.

---

### Requirement 10: Responsiveness Standards

**User Story:** As a developer, I want documented responsiveness rules that all new screens must follow, so the app looks great on every device from a small phone to a desktop.

#### Acceptance Criteria

1. THE Design_System SHALL define four named breakpoints: `xs` (≤ 360 px), `sm` (≤ 480 px), `md` (481–768 px), `lg` (≥ 769 px), and a `landscape-compact` condition (`max-height: 500px` and `orientation: landscape`).
2. THE Design_System SHALL require all font sizes to use `clamp(min, preferred-vw, max)` rather than fixed px values, referencing the responsive typography Tokens.
3. THE Design_System SHALL require all spacing within game screens to use the space Token scale or `clamp()` expressions derived from it.
4. WHEN the viewport matches `landscape-compact`, THE Design_System SHALL require game screens to hide floaters, reduce tile and card sizes, and hide progress dots.
5. THE Design_System SHALL document that game screens MUST set `touch-action: manipulation` and `-webkit-tap-highlight-color: transparent` on all interactive elements.

---

### Requirement 11: Token and Class Parser / Pretty-Printer

**User Story:** As a developer, I want the Token file to be parseable as a structured object and printable back to valid CSS, so that tooling (e.g. a theme switcher or token validator) can round-trip the token values.

#### Acceptance Criteria

1. THE Design_System SHALL provide a TypeScript `TokenParser` that reads the Theme_Token_File content and returns a `TokenMap` object (`Record<string, string>`) containing all custom property names and values.
2. WHEN a valid Theme_Token_File string is provided, THE TokenParser SHALL parse it into a TokenMap without data loss.
3. THE Design_System SHALL provide a `TokenPrinter` that accepts a `TokenMap` and returns a valid CSS string with all custom properties declared on `:root`.
4. FOR ALL valid `TokenMap` objects, parsing the output of `TokenPrinter` SHALL produce an equivalent `TokenMap` (round-trip property).
5. IF the Theme_Token_File contains a malformed custom property declaration, THEN THE TokenParser SHALL return a descriptive error identifying the offending line.
