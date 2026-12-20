export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden><i /><i /></div>
      <div className="page-enter">{children}</div>
    </>
  );
}
