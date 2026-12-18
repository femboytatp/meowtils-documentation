---
title: "Changelog"
---

## Version 2.1.0

:::note{icon="pencil"}
If you use Lunar Client, you will need to run the installation steps again.
:::

- Added Badlion Client support.
_Install it through the installer._

- Added Ornithe (Oneclient) support.
_Add Meowtils.jar to the mods folder - like any other mod._

- Added Vanilla support.
_Install it through the installer._

- Added toggle sound option to Settings module.

- Added Trajectories module.

- Added "Use team color" option to Denicker.

- Fixed AutoChest not working properly for ender chest on Hypixel.

- Fixed SniperWarning error.

- Added AutoBlacklist options for SniperWarning.

- Added on-screen/incoming projectiles for Indicators.

- Added toggle to disable hiding locraw messages in Requeue module.

- Added FlagDetector module.

- Fixed ItemAlerts alerting for bows even when bows were disabled.

- Fixed visual glitches in certain menus on Lunar Client while using Anti-Invis module.

- Added missing scale slider to PingHUD module.

- Made it so you can bind most keys (including mouse ones!).
_Previously you were unable to bind certain keys, especially mouse ones, to modules/etc. This should now be fixed._

- Fixed Urchin not showing properly.

- Moved all API keys to Settings module.
_When you add a **Hypixel** or **Coral** API key, add them in the **Settings** module._

- Added fade out option to BlockCount module.

- Added suffix option to BlockCount module.

- Added HUD option to PartyDetector module.

- Added Tweaks module (_This module may have a few issues depending on mods/environment._).
-Show own nametag
-Fix nametag rotation (relevant on vanilla/forge with no mods)
-Disable dynamic FOV (disable if you use Optifine zoom, this is broken ATM)
-No hurt cam

- Fixed ActionSounds triggering when using fake autoblock.
_This should only play the sound when you blocked a real hit, not while visually blocking your sword. Report it as a bug if it plays the sound when it shouldn't._

- Improved PartyDetector alert messages.

- Added arrow option to prefix (replaces brackets).

- Visually improved smooth font.

- Added GUI note component.

- Added more icons to Notifications.

- Fixed AutoBlacklist not working for snipers.

- Fixed proxy warning alerts even while conflict warning notifications were disabled.

- Improved scrolling (it now scrolls within the frame itself, and no longer uses the temporary system that just shifted the frame upwards).

- Improved GUI on odd scales a bit more, it should no longer leave as many artifacts. 
**NOTE: Report any visual issues you have**

- Re-organized modules in the Meowtils category.

- Removed Notifications module & moved the options to Settings module (this will reset your previous settings related to Notifications).

- Fixed Extension reloading causing certain config issues.

- Added **Config** module, you can now change between different Meowtils configs.

- Fixed opacity not being accurate for certain things in modules.

- Added **HitBoxes** module.

- Added Meowtils badge icons.
_This displays nametag icons for Meowtils staff, you can enable "Badge for self" which displays it for you as well, but this is visual only and not displayed to anyone else._

- Added new Installer.

- Added sword animation modes to **Animations** module.
_If you are using **Lunar Client**, disable sword option in their animations mod. For Badlion client keep their animations mod enabled. Other animation mods are untested - please test before reporting issues._

- Added runtime hook support for extensions.
_This allows you to retransform classes & apply  hooks at runtime, essentially providing the functionality of Mixins but at runtime._

- Fixed duplicate check in ShopHelper module not working properly.

- Made dump key in AutoChest exclude items that cannot be deposited into enderchest.

- Added modes to AutoChest; Auto will act like before, On key will not activate when opening a chest, On scroll will deposit/take when scrolling.
-Auto: Acts as old AutoChest
-On key: Doesn't activate unless you click the bound keys for deposit/take
-On scroll: Deposit/take depending on scroll-wheel direction

- Removed Urchin cache file requirement.

- Bug fixes.

## Version 2.0.1

- Added **PickupAlerts** module.
_Alerts you in chat when another player picks up selected item._

- Added "Arms" mode to **AccountHider**.
_Allows you to set the arm thickness for your skin._

- Fixed **AutoChest** not working on Hypixel after Bedwars update.

- Added Enderchest/Chest options to **AutoChest**.
_You can now select which chests this should work for._

- Added "Take" & "Dump" binds to **AutoChest**.
_This will allow you to either take resources from the chest, or dump all items including gear._
[docs.meowtils.dev](https://docs.meowtils.dev/modules/advanced/autochest/)

- Fixed `/shout` command not working properly.
_**Note: If this is still broken for you report the issue, and try disabling shout cooldown in Notifications module.**_

- Potentially fixed crash with "ItemPhysic Lite" mod.

## Version 2.0.0

:::note{icon="pencil"}
Your config will be reset.
:::

- Added **Lunar Client** support.   
_[Installation Guide](https://docs.meowtils.dev/guides/installation/#lunar-client)._

- Added **Extensions**.   
_**Extensions** are like scripts, you can add your own features. More can be read [**HERE**](https://docs.meowtils.dev/extensions/introduction/)._

- Updated **Stats**.   
    - Added keyless mode.   
    - Added Skywars stats.
    - Display in nametags.   
    - Auto-check for chat messages.   
    - Added **Urchin** support.   
    - Many improvements and customization.   
 
    **Commands:**   
    - `/info` - Shows basic info.
    - `/playerstatus` - Current status of that player.
    - `/recent` - Recently played games.

    _This will receive more updates in the future with more features & support for more gamemodes._

- Added feature modes, you can now disable disallowed modules to comply with server rules.   
_[Server Safety Guide](https://docs.meowtils.dev/guides/server-safety/)_

- Added **Animations** module.   
_FakeAutoBlock module was moved to this as well._

- Added **AntiMisplace** module.

- Added multiple capes & GIF support.   
_You can now have several capes to select from, as well as animated ones. [Cape Module](https://docs.meowtils.dev/modules/render/cape/)._

- Added **Requeue** module.
    - AutoRequeue option.
    - Requeue bind.
 
- Reworked "TimeWarpDisplay", now called **PearlDetector**.
    - Fixed some issues.
    - Added pearl thrown alerts.
 
- Added **Indicators** module.   
_Displays an ESP box on selected projectiles._

- Added **ItemESP** module.

- Added **EventTimers** module.

- Added **TimeChanger** module.

- Updated **Denicker**.   
    - Color option.   
    - Icon options.   
    - Ignore teammates option.
 
- Updated **ResourceTracker**.   
    - Stack messages.   
    - Sound mode.   
    - Tracker HUD.   

- Added **BedESP** module.

- Added **HeightOverlay** module.

- Added **ShopHelper** module.

- Added **ItemScale** module.

- Updated **ItemHighlight** module.   
    - Color customization.   
    - Opacity customization.   
    - Prevent drops.   
    - Item lists.

    _And more, view all on docs [ItemHighlight](https://docs.meowtils.dev/modules/skywars/itemhighlight/)._

- Updated **SkywarsAlerts**.   
    - Added more customization.   
    - Added name icons.

- Added **SessionStats** module.   
    _This is BedwarsCounter & SkywarsCounter combined with improvements._

- Added **PartyNotifier** module.   
_Previously known as "Notify", this sends notifications to your party chat. You are able to customize messages as well._

- Added **NoParticles** module.

- Added **MurdererFinder** module.

- Added **Freelook** module.

- Added **NickBot** module.

- Added **PingHUD** module & `/meowping` command.

- Added **GhostHand** module.

- Added **ChatFilter** module.   
_This replaces the old "ChatCleaner" module._

- Added **AutoBlacklist** module.

- **GUI** improvements.   
_Added new components, improved existing ones, and more._

- Added **Friends** list.   
_Players in your friends list will have a gold star next to their name, additionally you can make modules ignore sending alerts for them._

- Added **Icons** customization.

- Added blur background option.

- Added scrolling to the **GUI**.

- Made **ItemAlerts** items individually selectable again.

- Moved **AntiBot** to **Teams** module.

- Added short name options to **UpgradeHUD**.

- Added some notifications to the **Notifications** module.   
    - Mod conflicts.   
    - Shout cooldown.   
    - Bedwars challenge active.

- Added reminder to **TrapNotifier**.

- Added opacity to **BreakProgress**.

- Fixed **BlockCount** not displaying total blocks if using **AutoSwap**.

- Added "show locked slot" for **HotbarLock**.

- Renamed "HealthInfo" to **HealthDisplay**.   
_The ESP is now moved to its own module called **HealthESP**._

- Added toast notifications.   
_You can change preference in the Notifications module._

- Added `/meowtilsgui` command.   
_This opens the GUI._

- Performance improvements.   
_Many improvements in terms of general performance, overall memory usage, and GUI._

- Bug fixes.   
_Many bug fixes._

- And.. much more!   
_Most changes are not mentioned here._