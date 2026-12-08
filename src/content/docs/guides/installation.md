---
title: "Installation"
---

:::info
**Meowtils** is a one-time installation, after following these steps it will always inject into your game at startup. 
:::

Any future updates will be handled by the [Auto-Updater](/other/auto-updates/), which means you won't have to manually replace any files or install it again.

_The **Auto-Updater** can still be disabled if you want to update manually._

---

## Where do you want to install Meowtils?

- [Vanilla 1.8.9](/guides/installation/#vanilla)

- [Forge 1.8.9](/guides/installation/#forge)

- [Oneclient 1.8.9](/guides/installation/#oneclient)

- [Lunar Client 1.8.9](/guides/installation/#lunar-client)

- [Badlion Client 1.8.9](/guides/installation/#badlion-client)

:::warning
You can use third-party launchers, such as [Prism Launcher](https://prismlauncher.org/) or [Dawn Client](https://dawn.gg/), as long as their mod loaders or mappings are supported.

Additionally, if you are unable to launch the **Meowtils** jar, you will have to [Install Java](https://www.java.com/en/download/).
:::

## **Vanilla**

1. Launch **Meowtils.jar**.

2. Select "Vanilla 1.8.9", then click the **Install** button.   
_This creates a folder in the same directory with necessary files, do not delete them._

3. In the launcher you use, add the **JVM Argument** that was copied to your clipboard when installing. This will usually be located in their settings.

4. Launch Minecraft, **Meowtils** should now be injected automatically every launch as long as the **JVM Argument** is still in the list.

![Meowtils Installer Vanilla](../assets/vanilla_install.png)

### Vanilla Uninstall:

Remove the **JVM Argument** from the list, **Meowtils** will no longer be injected at launch.

## **Forge**

:::note{icon="pencil"}
This makes the assumption that you already have Forge installed, if not then you likely don't need it and should use Vanilla or another supported client instead.
:::

1. Locate your `mods` folder, this will be located in whatever instance you're attempting to run Minecraft with Forge in, default would be `.minecraft`.

2. Add the **Meowtils** jar to your `mods` folder.

3. Launch Minecraft, **Meowtils** will be loaded.

![Meowtils Installer Forge](../assets/forge_install.png)

### Forge Uninstall:

Remove the **Meowtils** jar from your `mods` folder.

## **Oneclient**

_Their mod loader is called Ornithe, also known as Fabric for legacy versions._

:::tip
While using **Oneclient**, there is already a way to add mods through their launcher.
:::

1. Locate the `mods` folder or the mods section in their launcher.

2. Add the **Meowtils** jar to your mods.

3. Launch Minecraft, **Meowtils** will be loaded.

![Meowtils Installer Ornithe](../assets/ornithe_install.png)

### Oneclient Uninstall:

Remove the **Meowtils** jar from your `mods` folder or delete it in the **Oneclient Launcher**.

## Lunar Client

1. Launch **Meowtils.jar**.

2. Select "Lunar Client 1.8.9", then click the **Install** button.   
_This creates a folder in the same directory with necessary files, do not delete them._

3. Open settings in **Lunar Launcher** (bottom left corner).

4. Enable advanced mode, next to the search bar:

    ![Lunar advanced mode](../assets/advanced-mode.png)

5. Navigate to the **Game Settings** section, scroll down until you find the **JVM Arguments** box, then paste the **JVM Arguments** that were copied when installing **Meowtils**.

6. If visible, click the save icon:

    ![Lunar save icon](../assets/save-icon.png)

![Meowtils Installer Lunar](../assets/lunar_install.png)

### Lunar Uninstall:

Remove **JVM Arguments**, go into the Lunar Launcher settings and remove the arguments you added when installing **Meowtils**, or clear all of them.

:::failure
If you are crashing after this, you need to delete the Lunar bake cache manually. This should not be needed on version **2.1.0** and above.

**Steps:**

1. Navigate to `.lunarclient`, usually located in your user directory.

2. Go to `offline` → `multiver` → `cache`.

3. Delete **every folder** in the cache folder.
:::

## Badlion Client

1. Launch **Meowtils.jar**.

2. Select "Badlion Client 1.8.9", then click the **Install** button. Make sure you completely closed the **Lunar Launcher** before this.   
_This creates a folder in the same directory with necessary files, do not delete them._

3. Launch Badlion through the Lunar Launcher, **Meowtils** will be loaded.

![Meowtils Installer Badlion](../assets/badlion_install.png)

### Badlion Uninstall:

Launch the **Meowtils.jar**, select "Badlion Client 1.8.9" and click **Uninstall** (located under the Install button). Make sure the **Lunar Launcher** is closed.

:::tip
You can download **Meowtils** again and run the same steps to uninstall, it doesn't have to be the original jar that you used for installation.
:::