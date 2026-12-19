export default function AdminHeader({ kicker, title, text, action }) {
  return (
    <div className="admin-header">
      <div>
        <p className="admin-kicker">{kicker}</p>
        <h1>{title}</h1>
      </div>
      <div className="admin-header-side">
        {text && <p>{text}</p>}
        {action}
      </div>
    </div>
  );
}
