export default function ChatModal({ open, onClose }) {
  if (!open) return null

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)' }}>
      <div
        style={{
          width: 640,
          maxWidth: '90vw',
          margin: '10vh auto',
          background: '#fff',
          padding: 16,
          borderRadius: 8,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Chat</h3>
          <button onClick={onClose}>Close</button>
        </div>
        <p>Chat UI placeholder.</p>
      </div>
    </div>
  )
}
