"use client";

/** Dismiss button for the homepage promo bar — hides the element with the given id. */
export default function PromoDismiss({ targetId }: { targetId: string }) {
  return (
    <button
      aria-label="Dismiss promotion"
      style={{
        position: "absolute", right: 0,
        background: "none", border: "none",
        color: "rgba(255,255,255,0.5)",
        fontSize: "1.1rem", lineHeight: 1,
        cursor: "pointer", padding: "2px 6px",
      }}
      onClick={() => {
        const bar = document.getElementById(targetId);
        if (bar) bar.style.display = "none";
      }}
    >
      ×
    </button>
  );
}
