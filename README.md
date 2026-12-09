
# NodeGraph.js

A modern, lightweight graph node editor for the web, similar to Unreal Blueprints or PureData. 
*(Modernized fork of the original LiteGraph.js by Javi Agenjo).*

Nodes can be programmed easily, and it includes an editor to construct and test graphs. It can be integrated easily into any existing web application, and graphs can be run without the need for the editor.

![Node Graph](imgs/node_graph_example.png "NodeGraph.js")

## Features
- **Canvas2D Rendering**: Zoom in/out, panning, easy to render complex interfaces, can be used inside a WebGLTexture.
- **Easy to use editor**: Searchbox, keyboard shortcuts, multiple selection, context menu, etc.
- **Optimized**: Supports hundreds of nodes per graph (both in editor and execution).
- **Customizable theme**: Colors, shapes, background.
- **Callbacks**: Personalize every action/drawing/event of nodes.
- **Subgraphs**: Nodes that contain graphs themselves.
- **Live mode system**: Hides the graph but calls nodes to render whatever they want (useful for UIs).
- **Server-side ready**: Graphs can be executed in Node.js.
- **Highly customizable nodes**: Color, shape, slots vertical or horizontal, widgets, custom rendering.
- **Easy to integrate**: Works in any JS application.
- **TypeScript support**: Fully typed for modern development.

## Nodes provided
Although it is easy to create new node types, NodeGraph.js comes with some default nodes:
- **Interface** (Widgets)
- **Math** (Trigonometry, math operations)
- **Audio** (AudioAPI and MIDI)
- **3D Graphics** (Postprocessing in WebGL)
- **Input** (Read Gamepad)

## Unity Integration (C# Runtime)
NodeGraph.js exports graphs as JSON, which can be executed natively in **Unity**. 
Check out the [`UnityRuntime/`](./UnityRuntime) directory for the C# implementation. This allows designers to visually build logic in the browser and run it at native speed in their game.

## Tools & Scripts
This repository comes with several utility scripts to improve Developer Experience (DevEx):
*   `node tools/validate-graph.js <file>`: Validates a graph JSON file (checks for duplicate IDs, missing nodes).
*   `node tools/generate-node.js <name>`: Generates a boilerplate custom node.
*   `./tools/cleanup-logs.sh`: Cleans up old log files (Linux/Mac).

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Docker (optional, for containerized deployment)

### Installation (Local Development)
```bash
git clone https://github.com/HvKOkla/NodeGraph.js.git
cd NodeGraph.js
npm install
npm run dev
```
Open `http://localhost:5173` to see the landing page, and click on "Open Module Editor" to launch the editor.

### Build for Production
```bash
npm run build
```

### Run with Docker
```bash
docker build -t nodegraph .
docker run -p 8080:80 nodegraph
```

## First Project

```html
<html>
<head>
	<link rel="stylesheet" type="text/css" href="nodegraph.css">
	<script type="module" src="nodegraph.js"></script>
</head>
<body style='width:100%; height:100%'>
<canvas id='mycanvas' width='1024' height='720' style='border: 1px solid'></canvas>
<script type="module">
import { LGraph, LGraphCanvas, LiteGraph } from './src/nodegraph.js';

var graph = new LGraph();
var canvas = new LGraphCanvas("#mycanvas", graph);

var node_const = LiteGraph.createNode("basic/const");
node_const.pos = [200,200];
graph.add(node_const);
node_const.setValue(4.5);

var node_watch = LiteGraph.createNode("basic/watch");
node_watch.pos = [700,200];
graph.add(node_watch);

node_const.connect(0, node_watch, 0);

graph.start();
</script>
</body>
</html>
```

## How to code a new Node type
Here is an example of how to build a node that sums two inputs:

```javascript
import { LiteGraph } from './src/nodegraph.js';

//node constructor class
function MyAddNode() {
  this.addInput("A","number");
  this.addInput("B","number");
  this.addOutput("A+B","number");
  this.properties = { precision: 1 };
}

//name to show
MyAddNode.title = "Sum";

//function to call when the node is executed
MyAddNode.prototype.onExecute = function() {
  var A = this.getInputData(0) || 0;
  var B = this.getInputData(1) || 0;
  this.setOutputData( 0, A + B );
}

//register in the system
LiteGraph.registerNodeType("basic/sum", MyAddNode);
```

## Projects using it
- [comfyUI](https://github.com/comfyanonymous/ComfyUI) (The original LiteGraph powers ComfyUI's node system)
- [webglstudio.org](http://webglstudio.org)

## Utils
The `utils/` folder contains several commands to generate docs, check errors, and build the minified version.

## Feedback
You can write any feedback or open an issue directly on the [GitHub Repository](https://github.com/HvKOkla/NodeGraph.js).

## Contributors
- **HvK_Okla** (Modernization, Vite migration, Unity C# runtime)
- atlasan
- kriffe
- rappestad
- InventivetalentDev
- NateScarlet
- coderofsalvation
- ilyabesk
- gausszhou

## 🙏 Credits
NodeGraph.js is a modernized fork of the original **LiteGraph.js** created by Javi Agenjo. 
See [CREDITS.md](./CREDITS.md) for the full list of acknowledgements and third-party libraries.

## License
MIT
