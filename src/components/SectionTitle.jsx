export default function SectionTitle({ title, text }) {
  return (
    <div className="mb-6">
      <h2 className="font-heading text-3xl font-semibold">{title}</h2>
      {text && <p className="text-sm text-muted">{text}</p>}
    </div>
  );
}
