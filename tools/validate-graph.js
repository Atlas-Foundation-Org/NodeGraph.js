
import fs from 'fs';
import path from 'path';

const filePath = process.argv[2];

if (!filePath) {
    console.error("Usage: node tools/validate-graph.js <path-to-graph.json>");
    process.exit(1);
}

try {
    const rawData = fs.readFileSync(path.resolve(filePath), 'utf-8');
    const graph = JSON.parse(rawData);

    
    if (!graph.nodes || !Array.isArray(graph.nodes)) {
        throw new Error("Invalid graph: 'nodes' array is missing.");
    }

    
    const ids = new Set();
    for (const node of graph.nodes) {
        if (ids.has(node.id)) {
            throw new Error(`Invalid graph: Duplicate node ID found (${node.id}).`);
        }
        ids.add(node.id);
    }

    console.log(`Graph is valid! Contains ${graph.nodes.length} nodes and ${graph.links?.length || 0} links.`);
} catch (err) {
    console.error(`Validation failed: ${err.message}`);
    process.exit(1);
}