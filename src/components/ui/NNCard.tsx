type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function NNCard({ children, className = "" }: Props) {
  return (
    <div
      className={className}
      style={{
        background: "var(--surface)",
        borderRadius: "var(--radius)",
        padding: 24,
        boxShadow: "var(--shadow)",
        border: "1px solid var(--border)",
      }}
    >
      {children}
    </div>
  );
}