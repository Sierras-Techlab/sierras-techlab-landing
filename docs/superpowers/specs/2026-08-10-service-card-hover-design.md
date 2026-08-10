# Service Card Hover Design

## Scope

Add a subtle hover response only to the four service cards on the homepage. Do not change support, team, case-study, or contact sections.

## Interaction

- On precise pointing devices, hovered service cards move upward by 4px.
- The border becomes softly green and the card gains a restrained green-tinted shadow.
- The transition lasts 250ms and uses the existing visual language.
- The featured service card keeps its current background and receives the same restrained interaction.
- Touch layouts receive no hover-specific styling.
- `prefers-reduced-motion: reduce` disables the movement and transition.

## Verification

- A unit test checks that the services grid exposes the hover enhancement hook.
- Run the complete test, lint, and production build commands with npm.
