import { Handle, Position } from "reactflow";

export default function UserQueryNode() {
  return (
    <div style={nodeStyle}>
    <strong>User Query</strong>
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
