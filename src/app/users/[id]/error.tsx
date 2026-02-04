"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="detailsCard">
      <h3 style={{ marginTop: 0 }}>Error</h3>
      <p className="muted">User ma’lumotini olishda xatolik bo‘ldi.</p>
      <button
        onClick={reset}
        style={{
          marginTop: 10,
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(59,130,246,0.22)",
          color: "white",
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </div>
  );
}
