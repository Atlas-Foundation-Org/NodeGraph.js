
import fs from 'fs';
import path from 'path';

const nodeName = process.argv[2];

if (!nodeName) {
    console.error("Usage: node tools/generate-node.js <node-name> (e.g., MyCustomNode)");
    process.exit(1);
}

const template = `// src/nodes/${nodeName}.js
import { LiteGraph } from '../nodegraph.js';

function ${nodeName}() {
    this.addInput("in", "number");
    this.addOutput("out", "number");
    this.properties = { multiplier: 1 };
}

${nodeName}.title = "${nodeName}";
${nodeName}.desc = "Auto-generated node";

${nodeName}.prototype.onExecute = function() {
    const input = this.getInputData(0) || 0;
    this.setOutputData(0, input * this.properties.multiplier);
};

LiteGraph.registerNodeType("custom/${nodeName}", ${nodeName});
`;

const filePath = path.join(process.cwd(), 'src', 'nodes', `${nodeName}.js`);

if (fs.existsSync(filePath)) {
    console.error(`File already exists: ${filePath}`);
    process.exit(1);
}

fs.writeFileSync(filePath, template);
console.log(`Node generated: ${filePath}`);