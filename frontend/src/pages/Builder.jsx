import { useState } from "react";
import { useNodesState, useEdgesState } from "reactflow";
import { ReactFlowProvider } from "reactflow";
import WorkflowCanvas from "../components/WorkflowCanvas";
import Sidebar from "../components/Sidebar";

const initialNodes = [];
const initialEdges = [];

export default function Builder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [output, setOutput] = useState(null);

  const validateWorkflow = () => {
    const userQueryNodes = nodes.filter((n) => n.type === "userQuery");
    const llmNodes = nodes.filter((n) => n.type === "llm");
    const outputNodes = nodes.filter((n) => n.type === "output");

    if (userQueryNodes.length !== 1)
      return "Workflow must contain exactly one User Query node.";
    if (llmNodes.length !== 1)
      return "Workflow must contain exactly one LLM node.";
    if (outputNodes.length !== 1)
      return "Workflow must contain exactly one Output node.";

    const adjacency = {};
    edges.forEach((e) => (adjacency[e.source] = e.target));

    let current = userQueryNodes[0].id;
    const visited = new Set();
    const order = [];

    while (current) {
      if (visited.has(current)) return "Workflow contains a cycle.";
      visited.add(current);
      order.push(current);
      current = adjacency[current];
    }

    const nodeMap = {};
    nodes.forEach((n) => (nodeMap[n.id] = n.type));
    const typeOrder = order.map((id) => nodeMap[id]);

    const validPatterns = [
      ["userQuery", "llm", "output"],
      ["userQuery", "knowledgeBase", "llm", "output"],
    ];

    const isValid = validPatterns.some(
      (pattern) =>
      pattern.length === typeOrder.length &&
      pattern.every((t, i) => t === typeOrder[i])
    );

    if (!isValid)
      return `Invalid workflow order: ${typeOrder.join(" → ")}`;

    return null;
  };

  const saveWorkflow = () => {
    const error = validateWorkflow();
    if (error) return alert(error);

    const workflow = { nodes, edges };
    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const runWorkflow = async () => {
    const error = validateWorkflow();
    if (error) return alert(error);

    try {
      const res = await fetch("http://127.0.0.1:8000/workflow/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workflow: { nodes, edges },
          query: "Explain what a workflow engine is",
        }),
      });

      const data = await res.json();
      setOutput(data.response);
    } catch (err) {
      alert("Failed to run workflow");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
    <Sidebar />

    <div style={{ flex: 1 }}>
    <ReactFlowProvider>
    <WorkflowCanvas
    nodes={nodes}
    edges={edges}
    setNodes={setNodes}
    setEdges={setEdges}
    onNodesChange={onNodesChange}
    onEdgesChange={onEdgesChange}
    />
    </ReactFlowProvider>
    </div>

    <div style={{ width: "300px", padding: "16px", borderLeft: "1px solid #333" }}>
    <h3>Config</h3>

    <button style={{ width: "100%" }} onClick={saveWorkflow}>
    Save Workflow
    </button>

    <button style={{ width: "100%", marginTop: 8 }} onClick={runWorkflow}>
    Run Workflow
    </button>

    {output && (
      <pre style={{
        marginTop: 12,
        padding: 10,
        background: "#111",
        color: "#0f0",
        fontSize: 12,
        maxHeight: 200,
        overflow: "auto",
      }}>
      {JSON.stringify(output, null, 2)}
      </pre>
    )}
    </div>
    </div>
  );
}
