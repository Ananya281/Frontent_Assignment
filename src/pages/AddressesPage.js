import { Link } from "react-router-dom";
import { useAddressBook } from "../context/AddressBook";
import AddressCard from "../components/AddressCard";

export default function AddressesPage() {
  const { items, remove } = useAddressBook();

  return (
    <section>
      <div className="sectionHead">
        <div>
          <h1>My Addresses</h1>
          <p className="muted">Manage your saved addresses</p>
        </div>
        <Link to="/form" className="btn">+ Add Address</Link>
      </div>

      {items.length === 0 ? (
        <p className="empty">No addresses yet. Click “Add Address”.</p>
      ) : (
        <div className="grid">
          {items.map((it) => (
            <AddressCard key={it.id} item={it} onDelete={remove} />
          ))}
        </div>
      )}
    </section>
  );
}
