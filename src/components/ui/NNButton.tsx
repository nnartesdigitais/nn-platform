type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function NNButton({
  children,
  onClick,
  type = "button",
}: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: "var(--primary)",
        color: "#fff",
        padding: "12px 22px",
        borderRadius: 12,
        border: "none",
        fontWeight: 600,
        transition: ".2s",
      }}
    >
      {children}
    </button>
  );
}