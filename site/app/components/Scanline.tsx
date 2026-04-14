export function Scanline() {
  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, rgba(0, 255, 65, 0.03) 0px, transparent 1px, transparent 2px, rgba(0, 255, 65, 0.03) 3px)",
          zIndex: 100,
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none animate-pulse"
        style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(0, 217, 255, 0.05) 50%, transparent 100%)",
          zIndex: 101,
          animation: "scanline 4s linear infinite",
        }}
      />
      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </>
  );
}
