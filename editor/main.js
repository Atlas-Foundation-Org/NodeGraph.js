import { LiteGraph, LGraph, LGraphCanvas } from '../src/nodegraph.js';
const graph = new LGraph();
const container = document.getElementById("main");
const canvasElement = document.createElement("canvas");
canvasElement.width = container.clientWidth;
canvasElement.height = container.clientHeight;
container.appendChild(canvasElement);

const canvas = new LGraphCanvas(canvasElement, graph);

window.addEventListener('resize', () => {
    canvasElement.width = container.clientWidth;
    canvasElement.height = container.clientHeight;
    canvas.setDirty(true, true);
});



async function loadNodesSafely() {
    const nodeFiles = [
        'base', 'logic', 'events', 'math', 'math3d', 'strings', 
        'interface', 'geometry', 'graphics', 'input', 'midi', 'audio', 'network', 'others'
      
    ];

    for (const file of nodeFiles) {
        try {
            console.log(`Chargement des nœuds : ${file}.js...`);
            await import(`../src/nodes/${file}.js`);
            console.log(`Nœuds chargés : ${file}.js`);
        } catch (error) {
            console.warn(`Échec du chargement de ${file}.js :`, error.message);
            
        }
    }
    
    console.log("Tous les nœuds ont été traités. L'éditeur est prêt.");
}

loadNodesSafely().then(() => {
    
    const node = LiteGraph.createNode("basic/const");
    if (node) {
        node.pos = [200, 200];
        graph.add(node);
        graph.start();
    }
});

console.log("Éditeur initialisé (mode sécurisé) !");