import { Handle, Position } from "reactflow";

export default function OutputNode() {
  return (
    <div style={nodeStyle}>
    <strong>Output</strong>
    <Handle type="target" position={Position.Left} />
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
