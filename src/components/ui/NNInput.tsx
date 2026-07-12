type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function NNInput(props: Props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "12px 14px",
        borderRadius: 12,
        border: "1px solid var(--border)",
        background: "#fff",
      }}
    />
  );
}