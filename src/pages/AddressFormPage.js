import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAddressBook } from "../context/AddressBook";

const okPhone = (p) => /^[0-9+\-\s()]{7,}$/.test(p || "");

export default function AddressFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);

  const { add, update, get } = useAddressBook();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullName: "", phone: "", street: "" });
  const [err, setErr] = useState({});

  useEffect(() => {
    if (editing) {
      const found = get(id);
      if (found) setForm({ fullName: found.fullName, phone: found.phone, street: found.street });
    }
  }, [editing, id, get]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    else if (!okPhone(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.street.trim()) e.street = "Street address is required.";
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    editing ? update(id, form) : add(form);
    navigate("/addresses");
  };

  return (
    <section>
      <Link to="/addresses" className="back">← Back to Addresses</Link>
      <h1>{editing ? "Edit Address" : "Add New Address"}</h1>
      <p className="muted">Fill in the details below to save a new address</p>

      <form className="panel" onSubmit={submit} noValidate>
        <label className="field">
          <span>Full Name</span>
          <input name="fullName" value={form.fullName} onChange={change} placeholder="John Doe" />
          {err.fullName && <em className="error">{err.fullName}</em>}
        </label>

        <label className="field">
          <span>Phone Number</span>
          <input name="phone" value={form.phone} onChange={change} placeholder="+1 (555) 123-4567" />
          {err.phone && <em className="error">{err.phone}</em>}
        </label>

        <label className="field">
          <span>Street Address</span>
          <input name="street" value={form.street} onChange={change} placeholder="123 Main Street, Apt 4B" />
          {err.street && <em className="error">{err.street}</em>}
        </label>

        <div className="formActions">
          <Link to="/addresses" className="ghost">Cancel</Link>
          <button className="btn">{editing ? "Save Changes" : "Save Address"}</button>
        </div>
      </form>
    </section>
  );
}
