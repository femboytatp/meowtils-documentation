---
title: "Entrypoint"
---

This is your main point of entry, it is called once when your **Extension** is loaded.

:::note[Info]
You are required to register modules, classes with events, and so on.
:::

## Requirements

1. Create a class called `Main.java`.

2. Add a `public static` method that returns `void`.

3. Name it `init`.

:::note[Example]{icon="document"}
``` java
public class Main {

    public static void init() {
        // Register here
    }
}
```
:::

## What do you need to register?

:::tip[Tip]
You should init your own stuff here as well.
:::

- [Modules](/extensions/gui/module/)

    :::note[Example]{icon="document"}
    ``` java
    Extension.registerModule(new ExampleModule());
    ```
    :::

- [Events](/extensions/events/)

    :::note[Example]{icon="document"}
    ``` java
    // Not needed for module classes - that is done automatically
    Extension.registerEvent(new ExampleHandler());
    ```
    :::

- [Commands](/extensions/basic/commands/)

    :::note[Example]{icon="document"}
    ``` java
    CommandHandler.register(new ExampleCommand());
    ```
    :::

- [Slot Background](/extensions/render/slot-background/)

    :::note[Example]{icon="document"}
    ``` java
    SlotManager.register(new ExampleSlot());
    ```
    :::

- [Name Icons](/extensions/render/name-icons/)

    :::note[Example]{icon="document"}
    ``` java
    IconManager.register(new ExampleIcon());
    ```
    :::