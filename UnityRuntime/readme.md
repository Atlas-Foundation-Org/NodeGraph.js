# NodeGraph.js - Unity Runtime (C#)

This directory contains the C# runtime to execute NodeGraph.js exported graphs natively inside Unity.

It allows designers and developers to build logic visually in the web-based NodeGraph.js editor, export it as a lightweight JSON file, and have it run seamlessly and efficiently inside a Unity game.

## 📦 Contents

*   **`LiteGraph.cs`**: The core execution engine (LGraph, LGraphNode, LLink, etc.).
*   **`LiteGraphNodes.cs`**: The C# implementations of the basic nodes (Time, Const, Watch, Math, etc.).
*   **`SimpleJSON.cs`**: A fast and dependency-free JSON parser designed specifically for Unity. (Credits to the original author, Bunyamin Kurniawan).
*   **`LiteGraphTest.cs`**: A sample MonoBehaviour script to verify that the graph execution works in your scene.
*   **`graph.JSON`**: A sample graph exported directly from the web editor.

## 🚀 How to use

1.  Copy the C# files (`LiteGraph.cs`, `LiteGraphNodes.cs`, `SimpleJSON.cs`) into your Unity project's `Assets/Scripts/NodeGraph/` folder.
2.  Create an empty GameObject in your Unity scene.
3.  Attach the `LiteGraphTest` component to this GameObject.
4.  Place your exported `graph.JSON` file in the `Assets/Resources/` folder (or modify the test script to load it from your preferred path).
5.  Press Play. The graph will execute natively in the Unity Console.

## 🏗️ Architecture

This runtime follows a strict **Authoring vs Runtime** separation:
*   **Authoring:** The web editor generates JSON data. No gameplay logic is executed in the browser.
*   **Runtime:** Unity parses the JSON and executes the `onExecute()` loop of each node at native C# speed.

## ⚠️ Status

This C# runtime is provided as a reference implementation. It is functional but considered in an **Alpha** state.
*   It is currently compatible with Unity's standard MonoBehaviour lifecycle.
*   It requires the `SimpleJSON` dependency provided in this directory.
*   Some newer nodes added to the web editor may need their C# counterparts implemented.

## 📄 Credits

Original C# implementation by the LiteGraph.js community.
Modernized, documented, and integrated into NodeGraph.js by [HvK_Okla](https://github.com/HvKOkla).
