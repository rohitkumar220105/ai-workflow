import { Handle, Position } from "reactflow";

export default function KnowledgeBaseNode() {
  return (
    <div style={nodeStyle}>
    <strong>Knowledge Base</strong>

    <Handle type="target" position={Position.Left} />
    <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeStyle = {
  padding: 10,
  border: "1px solid #555",
  borderRadius: 6,
  background: "#1e1e1e",
  color: "white",
};
