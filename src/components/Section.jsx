export default function Section({ title, children }) {
  return (
    <section>
      <div className="wrap">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
