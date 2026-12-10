---
title: "Extensions"
---

---

An **Extension** is an external file that is loaded by **Meowtils**, it acts as a bridge that allows you to interact with both **Meowtils** and Minecraft itself. They could be compared to scripting and modding.

Modules from extensions will show up in a new category called `Extensions`.

:::danger
Extensions have very few limitations, they have the same permissions as Minecraft does. This means they may execute unwanted or malicious code.

**ONLY DOWNLOAD EXTENSIONS FROM TRUSTED SOURCES**
:::

:::note{icon="pencil"}
These docs make the assumption that you have at least **some** past experience with java and Minecraft in general.
:::

## Why use **Extensions**?

**Extensions** provide a way to modify Minecraft in many ways without having to load a traditional mod. Additionally they are supported on **several clients**.

- Runtime loading.

    _**Extensions** can be loaded at runtime, and swapped whenever. You can update your code while actively playing without ever having to disconnect or restart. This includes hooks, which acts as a replacement for mixins._

- No GUI or config code needed.
    
    _This is all handled by **Meowtils**, you can easily add modules to the existing GUI if you want to._

- No Mod ID.

    _Fully hidden from servers, unlike a regular Forge mod._

- Multi-Client support.

    _Your **Extension** will work in every environment that **Meowtils** supports with no changes from your part._

## Usage

To use an **Extension**, simply put it in the `extensions` folder located in the `meowtils` folder in your game directory.

**Command:** `/extensions`

:::info
**Extension** files should always end with `.meowtils`.
:::

### Loading

#### At launch:

**Extensions** that already exist in your folder are automatically loaded when **Meowtils** loads.

#### At runtime:

You can add, remove, or swap **Extensions** during runtime and then do `/reload`.

## What is an **Extension** file?

Like a jar, a **Meowtils Extension** is an archive of compiled java class files. This is the same thing a regular Minecraft mod would be, except with a different file extension (.meowtils not .jar) and content requirements.

### Decompiling

You can use any java decompiler to decompile an **Extension** to view the code.

:::example
[**Online Decompiler**](https://www.javadecompilers.com/)   

[**Recaf**](https://recaf.coley.software/home.html)
:::

:::tip
Some decompilers may only allow files with the .jar file extension, in that case you can temporarily rename it from **Extension.meowtils** to **Extension.jar** and it should work. This will not corrupt the file.
:::