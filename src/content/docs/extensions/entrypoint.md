---
title: "Entrypoint"
---

This is your main point of entry, it is called once when your **Extension** is loaded.

:::info
You are required to register modules, classes with events, and so on.
:::

## Requirements

1. Create a class called `Main.java`.

2. Add a `public static` method that returns `void`.

3. Name it `init`.

:::example
``` java
public class Main {

    public static void init() {
        // Register here
    }
}
```
:::

## What do you need to register?

:::tip
You should init your own stuff here as well.
:::

- [Modules](/extensions/gui/module/)

    :::example
    ``` java
    Extension.registerModule(new ExampleModule());
    ```
    :::

- [Events](/extensions/events/)

    :::example
    ``` java
    // Not needed for module classes - that is done automatically
    Extension.registerEvent(new ExampleHandler());
    ```
    :::

- [Commands](/extensions/basic/commands/)

    :::example
    ``` java
    CommandHandler.register(new ExampleCommand());
    ```
    :::

- [Slot Background](/extensions/render/slot-background/)

    :::example
    ``` java
    SlotManager.register(new ExampleSlot());
    ```
    :::

- [Name Icons](/extensions/render/name-icons/)

    :::example
    ``` java
    IconManager.register(new ExampleIcon());
    ```
    :::