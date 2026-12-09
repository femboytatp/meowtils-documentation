---
title: "HitBoxes"
tags:
  - safe
---

#### Renders a box around selected entities.

---

## Color

Sets the color for hitboxes, if no other options change colors.

## Mode

### 3D

Renders a 3D box around selected entities with their hitbox as size.

### 2D

Renders a 2D box around selected entities, this will always render through walls/other entities even if "Through walls" is disabled.

## Ignore bots

Ignores players that are considered bots, depending on [Teams Module](../meowtils/teams/).

## Use team color

Will instead use team color for players, and pre-defined colors for other entities.

## Through walls

Renders hitboxes through walls & entities.

## Fill box

Fills the entire box rather than just outline for entities it should render on.

## Targets

**For players:**

- Enemies - Render for anyone who isn't a teammate.
- Teammates - Render for teammates.
- Self - Will render for your own player while in third person mode.

**For other entities:**

- Zombies: Dark green
- Skeletons: White
- Blazes: Gold
- Silverfish: White
- Golems: Dark red
- Withers: Aqua
- Dragons: Dark purple