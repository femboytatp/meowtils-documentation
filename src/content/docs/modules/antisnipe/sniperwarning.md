---
title: "SniperWarning"
tags:
  - legit
---

#### Warns you of certain players that may be snipers.

---

## Fetch stats

Fetches and prints stats for warned players.

:::note[Note]{icon="pencil"}
This only works when you are in a Bedwars or Skywars game, and only applies to Hypixel stats.
:::

## Ping sound

Plays a sound for warnings.

## Check gear

Checks gear for snipers.

**Applies to:**

- Chainmail Armor + Iron Sword
- Golden Pickaxe + Milk

## Check name

Checks if a player has a blacklisted name, and if so warn them for being a potential sniper.

**Applies to:**

```txt title="Sniper Names"
mcalt_,
mcalts_,
hassalt_,
dogalt_,
mal_,
bym_,
jy6_,
lf_,
wg_,
ggnekito,
dahai_,
tzi,
nicegen,
opalalts,
msmc,
myau,
vape,
snipe,
nicealts,
rave,
alt,
client,
hack,
hax,
fernan,
watchdog,
anticheat
```

:::note[Info]
This may not be 100% accurate, as it only checks if a name contains typical phrases that indicate a cheater or sniper.
:::

## Check stats

:::note[Note]{icon="pencil"}
This requires you to use a valid API for [Stats](/modules/hypixel/stats/).
:::

This checks stats of players to detect potentially suspicious accounts.

**Applies to:**

- Clutch Ratio

- Final kill & FKDR balance

_A low final kill count while also having a high FKDR may indicate a suspicious account._