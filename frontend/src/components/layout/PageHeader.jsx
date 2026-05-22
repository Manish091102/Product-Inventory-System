export default function PageHeader({ title, description, action }) {
  return (
    <div className="page__header">
      <div className="page__header-main">
        <h2 className="page__title">{title}</h2>
        {description && <p className="page__desc">{description}</p>}
      </div>
      {action && <div className="page__header-action">{action}</div>}
    </div>
  );
}
