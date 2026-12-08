---
title: "Settings"
---

#### General settings.

---

## Mod

General settings that are related to the **Meowtils** mod.

### Auto-Updates

If enabled, new updates will automatically be installed. This is opt-out and if disabled it will only provide a link to the update page for you to manually install it.

More about **Auto-Updater** [**HERE**](/other/auto-updates/).

### Smooth font

Uses smooth font for HUD elements and modules that render text in your world. If disabled the normal Minecraft font will be used instead.

:::info
The GUI will always use smooth font regardless of this setting.
:::

### Copy chat

Allows you to copy chat messages by hovering over them and right clicking.

:::bug[Important]
Certain chat mods or clients may break this, which in that case you should use the copy chat feature provided by those modifications instead.
:::

## Prefix

Settings to customize the prefix shown in chat messages.

**Modes:** _Default, Myau, Fire, Nebula, Air, Custom, Short_

Allows you to customize the prefix shown for **Meowtils** related chat messages.

:::tip
Use the `/theme` command to pick colors for Custom & Short themes.
:::

### Lowercase

Will make all prefix letters lowercase.

### Use arrow

Replaces the brackets and colon with an arrow instead, between the prefix and message.

### Preview

Sends a message in chat so you can view how the prefix currently looks.

## Notifications

Change what notifications should be sent, and how to display them.

### Prefer

#### Notification

Prefers sending a toast notification in the bottom right corner. This may not include all notifications, certain things will still send chat messages.

#### Chat

Sends notifications as chat messages.

#### Both

Sends both a toast notification if available as well as a chat message.

### Module toggled

Will send a notification when toggling a module.

### Toggle sound

Plays a sound when toggling a module, regardless if you toggle it with a key or in the GUI.

### Start notifications

Sends a chat message the first time you're in a world, each instance. Contains general information or update news.

### Mod conflict warnings

Similar to start notifications this sends a chat message the first time you join a world for each instance, alerting you of potential mod conflicts or redundant mods. 

:::tip
If you want to ignore potential mod conflicts you can safely disable this.
:::

### Challenge warning

Warns you if you have a challenge active while queuing in Bedwars.

### Shout cooldown

Tells you when your shout cooldown has ended in Bedwars.

:::info
This only applies to the custom `/sh` shortcut command.
:::

### Blacklisted warning

Warns you if a player thats in your blacklist is seen in your world.

### Show banned player

Attempts to track if any players in your current world were banned when ban messages appear on Hypixel.

## API

Different API keys that may be required for some features to work.

### Hypixel Key

:::info[Hypixel API]
In order to use the Hypixel API you need a key.

**How to obtain an API key:**

1. Go to [Hypixel Developer Dashboard](https://developer.hypixel.net/).

2. Sign in with your Hypixel forums account.

3. Click `CREATE API KEY`

4. In-game, add your key with `/meowapi <key>`

_Normal keys don't last forever and will have to be regenerated. You may also need a forums account that is older than a day._
:::

### Coral Key

:::info[Coral API]
In order to use Urchin you need a Coral API key.

**How to obtain an API key:**

1. Join [Urchin Discord](https://discord.gg/urchin)

2. Verify with your username, this assumes you have linked your discord to your username on Hypixel.

3. Run /info then /dashboard to generate your API key with their **coral discord bot**.
:::