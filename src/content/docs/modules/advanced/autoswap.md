---
title: "AutoSwap"
tags:
  - blatant
---

#### Automatically swap slots during certain events..

:::warning
This automatically swaps slots for you, which might be detected on advanced anticheats.
:::

---

## Delay

The delay in `ms` between slot swaps.

:::note{icon="pencil"}
If you manually swap before this, **AutoSwap** will cancel its own actions.
:::

## On Depleted

This will swap to the same item you last held, but if that no longer exists it will fall-back to a whitelist of similar items.

**Similar item whitelist:**

### Blocks

- Stone
- Grass
- Dirt
- Planks
- Wool
- Wood
- Glass
- Leaves
- Clay
- Logs

### Projectiles

- Egg
- Snowball

### Resources

- Iron Ingot
- Gold Ingot
- Diamond
- Emerald

### Pearls

- Ender Pearl

### Swords

- Swords

### Tools

- Fishing Rod
- Pickaxe
- Axe
- Shovel
- Hoe
- Flint and Steel

## On Attack

Swaps to selected item when attacking an entity.

### Priority

#### Sword

Always swaps to highest damage sword if you have one, while **Allow Swords** is enabled.

#### Knockback

Always swaps to the item with the highest knockback enchantment if you have one, while **Allow Knockback Items** is enabled.

#### Void

Dynamically swaps between items depending on if you are currently facing void or not. If you are facing void, this will swap to highest knockback item, otherwise it will swap to highest damage sword.

### Void distance

The distance from an edge you need to be for this to swap to a knockback item, otherwise it will fall back to using highest damage sword.

:::info
This only applies to the **Void** priority mode.
:::

### Allow Swords

Allows swapping to the sword with the highest damage, that is currently in your hotbar.

### Allow Knockback Items

Allows swapping to the item with the highest knockback enchant level, that is currently in your hotbar.