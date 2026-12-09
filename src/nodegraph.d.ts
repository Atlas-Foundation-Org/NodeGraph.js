
export type NodeID = number | string;

export type SlotType = string | number | typeof LiteGraph.EVENT | typeof LiteGraph.ACTION;

export interface LGraphNodeSlot {
    name: string;
    type: SlotType;
    link: number | null; // for inputs
    links?: number[];    // for outputs
    label?: string;
}

export interface LLinkData {
    id: number;
    origin_id: NodeID;
    origin_slot: number;
    target_id: NodeID;
    target_slot: number;
    type: string | number;
}

export class LLink {
    id: number;
    type: string | number;
    origin_id: NodeID;
    origin_slot: number;
    target_id: NodeID;
    target_slot: number;
    _data: any;
    _pos: Float32Array;
    
    constructor(id?: number, type?: string, origin_id?: NodeID, origin_slot?: number, target_id?: NodeID, target_slot?: number);
    configure(o: any): void;
    serialize(): any[];
}

export class LGraphNode {
    id: NodeID;
    title: string;
    type: string;
    size: [number, number];
    pos: Float32Array; // Often used as [x, y]
    graph: LGraph | null;
    
    inputs: LGraphNodeSlot[];
    outputs: LGraphNodeSlot[];
    properties: Record<string, any>;
    properties_info: any[];
    flags: Record<string, any>;
    mode: number;

    constructor(title?: string);
    
    configure(info: any): void;
    serialize(): any;
    clone(): LGraphNode | null;
    getTitle(): string;
    
    setProperty(name: string, value: any): void;
    
    setOutputData(slot: number, data: any): void;
    getInputData(slot: number, force_update?: boolean): any;
    getInputDataByName(slot_name: string, force_update?: boolean): any;
    getInputDataType(slot: number): string | null;
    
    isInputConnected(slot: number): boolean;
    isOutputConnected(slot: number): boolean;
    
    getInputInfo(slot: number): LGraphNodeSlot | null;
    getOutputInfo(slot: number): LGraphNodeSlot | null;
    getInputLink(slot: number): LLink | null;
    getInputNode(slot: number): LGraphNode | null;
    getOutputNodes(slot: number): LGraphNode[] | null;
    
    addInput(name: string, type?: SlotType, extra_info?: any): LGraphNodeSlot;
    addOutput(name: string, type?: SlotType, extra_info?: any): LGraphNodeSlot;
    addProperty(name: string, default_value: any, type?: string, extra_info?: any): any;
    setSize(size: [number, number]): void;
    
    // Execution hooks
    onExecute?(param?: any, options?: any): void;
    onAction?(action: string, param: any, options: any, action_slot: number): void;
    onConfigure?(info: any): void;
    onSerialize?(o: any): void;
    onPropertyChanged?(name: string, value: any, prev_value: any): boolean | void;
    onDrawBackground?(ctx: CanvasRenderingContext2D, graphcanvas: LGraphCanvas): void;
    onDrawForeground?(ctx: CanvasRenderingContext2D, graphcanvas: LGraphCanvas): void;
    
    trigger(action: string, param?: any, options?: any): void;
    triggerSlot(slot: number, param?: any, link_id?: number, options?: any): void;
}

export class LGraph {
    _nodes: LGraphNode[];
    _nodes_by_id: Record<string, LGraphNode>;
    _groups: any[];
    links: Record<number, LLink>;
    
    status: number;
    last_node_id: number;
    last_link_id: number;
    globaltime: number;
    fixedtime: number;
    elapsed_time: number;

    constructor(o?: any);

    clear(): void;
    start(interval?: number): void;
    stop(): void;
    runStep(num?: number, do_not_catch_errors?: boolean, limit?: number): void;
    updateExecutionOrder(): void;
    
    add(node: LGraphNode, skip_compute_order?: boolean): LGraphNode | null;
    remove(node: LGraphNode): void;
    getNodeById(id: NodeID): LGraphNode | null;
    
    findNodesByClass(classObject: any, result?: LGraphNode[]): LGraphNode[];
    findNodesByType(type: string, result?: LGraphNode[]): LGraphNode[];
    findNodeByTitle(title: string): LGraphNode | null;
    findNodesByTitle(title: string): LGraphNode[];
    
    getNodeOnPos(x: number, y: number, nodes_list?: LGraphNode[], margin?: number): LGraphNode | null;
    
    serialize(): any;
    configure(data: any, keep_old?: boolean): boolean;
    load(url: string | File | Blob, callback?: Function): void;
    
    attachCanvas(graphcanvas: LGraphCanvas): void;
    detachCanvas(graphcanvas: LGraphCanvas): void;
    
    // Events
    onNodeAdded?(node: LGraphNode): void;
    onNodeRemoved?(node: LGraphNode): void;
    onConnectionChange?(node: LGraphNode): void;
    onBeforeStep?(): void;
    onAfterStep?(): void;
    onPlayEvent?(): void;
    onStopEvent?(): void;
}

export class LGraphCanvas {
    graph: LGraph | null;
    canvas: HTMLCanvasElement;
    bgcanvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    
    selected_nodes: Record<string, LGraphNode>;
    visible_nodes: LGraphNode[];
    current_node: LGraphNode | null;
    node_dragged: LGraphNode | null;
    
    ds: { scale: number, offset: [number, number] };
    background_image: string;
    clear_background: boolean;
    render_shadows: boolean;
    render_connections_shadows: boolean;
    render_curved_connections: boolean;
    render_canvas_border: boolean;
    live_mode: boolean;

    constructor(canvas: HTMLCanvasElement | string, graph?: LGraph, options?: any);
    
    setDirty(fg: boolean, bg: boolean): void;
    draw(fg?: boolean, bg?: boolean): void;
    
    // Many internal rendering methods can be left out of the public typings
    // to keep the file clean, unless users need to call them.
}

export interface LiteGraphStatic {
    VERSION: number;
    CANVAS_GRID_SIZE: number;
    NODE_TITLE_HEIGHT: number;
    // ... other constants
    
    ALWAYS: 0;
    ON_EVENT: 1;
    NEVER: 2;
    ON_TRIGGER: 3;
    
    EVENT: -1;
    ACTION: -1;
    INPUT: 1;
    OUTPUT: 2;
    
    registered_node_types: Record<string, any>;
    
    registerNodeType(type: string, base_class: any): void;
    unregisterNodeType(type: string | any): void;
    createNode(type: string, title?: string, options?: any): LGraphNode | null;
    getNodeType(type: string): any;
    
    wrapFunctionAsNode(name: string, func: Function, param_types: any, return_type: any, properties?: any): any;
    buildNodeClassFromObject(name: string, object: any): any;
    
    isValidConnection(type_a: SlotType, type_b: SlotType): boolean;
    uuidv4(): string;
    cloneObject(obj: any, target?: any): any;
    getTime(): number;
    
    // Hooks
    onNodeTypeRegistered?(type: string, base_class: any): void;
    onNodeTypeReplaced?(type: string, base_class: any, prev: any): void;
}

export const LiteGraph: LiteGraphStatic;

export const global: any;