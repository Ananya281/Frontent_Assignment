import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import AddressesPage from "./pages/AddressesPage";
import AddressFormPage from "./pages/AddressFormPage";
import { AddressBookProvider } from "./context/AddressBook";

export default function App() {
  return (
    <AddressBookProvider>
      <div className="wrap">
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/addresses" replace />} />
          <Route path="/addresses" element={<AddressesPage />} />
          <Route path="/form" element={<AddressFormPage />} />
          <Route path="/form/:id" element={<AddressFormPage />} />
        </Routes>
      </div>
    </AddressBookProvider>
  );
}
