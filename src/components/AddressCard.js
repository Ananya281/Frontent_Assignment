import { Link } from "react-router-dom";

export default function AddressCard({ item, onDelete }) {
  return (
    <article className="card">
      <div className="row">
        <span className="tag">Full Name</span>
        <div className="val">{item.fullName}</div>
      </div>
      <div className="row">
        <span className="tag">Phone</span>
        <div className="val">{item.phone}</div>
      </div>
      <div className="row">
        <span className="tag">Address</span>
        <div className="val">{item.street}</div>
      </div>

      <div className="actions">
        <Link to={`/form/${item.id}`} className="ghost">Edit</Link>
        <button className="danger" onClick={() => onDelete(item.id)}>Delete</button>
      </div>
    </article>
  );
}
