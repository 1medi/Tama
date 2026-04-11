export default function Box({ title, more, id, tone = "green", as: Heading = "h2", children }) {
  return (
    <section id={id} className={`tm-box tm-box-${tone}`}>
      <div className="tm-box-head">
        <Heading>{title}</Heading>
        {more}
      </div>
      <div className="tm-box-body">{children}</div>
    </section>
  );
}
