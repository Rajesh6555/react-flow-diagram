import React, { useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

const initialNodes = [
  { id: "1", position: { x: 100, y: 100 }, data: { label: "Start" } },
  { id: "2", position: { x: 300, y: 100 }, data: { label: "Process" } },
  { id: "3", position: { x: 500, y: 100 }, data: { label: "End" } },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2", label: "Next" },
  { id: "e2-3", source: "2", target: "3", label: "Done", animated: true },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (connection) => setEdges((eds) => addEdge(connection, eds));

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export default App;
