const nodes = [
  { type: "userQuery", label: "User Query" },
{ type: "knowledgeBase", label: "Knowledge Base" },
{ type: "llm", label: "LLM" },
{ type: "output", label: "Output" },
];

export default function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div style={{ width: 240, borderRight: "1px solid #333", padding: 16 }}>
    <h3>Nodes</h3>

    {nodes.map((node) => (
      <div
      key={node.type}
      draggable
      onDragStart={(e) => onDragStart(e, node.type)}
      style={{
        padding: "8px",
        marginBottom: "8px",
        border: "1px solid #555",
        borderRadius: "4px",
        cursor: "grab",
        background: "#1e1e1e",
      }}
      >
      {node.label}
      </div>
    ))}
    </div>
  );
}
