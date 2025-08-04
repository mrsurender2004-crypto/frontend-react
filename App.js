import React, { useEffect, useState } from 'react';
import { FiSearch, FiMail, FiUser, FiShoppingCart } from 'react-icons/fi';

function App() {
  const [customers, setCustomers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/customers')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch customers');
        return res.json();
      })
      .then((data) => {
        setCustomers(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const results = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(value) ||
        c.email.toLowerCase().includes(value)
    );
    setFiltered(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          📋 Customer Dashboard
        </h1>

        {/* Search Bar */}
        <div className="flex items-center bg-white shadow-sm border rounded-lg overflow-hidden mb-8">
          <div className="px-3 text-gray-500">
            <FiSearch />
          </div>
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by name or email..."
            className="w-full p-2 focus:outline-none"
          />
        </div>

        {/* Loading/Error */}
        {loading && <p className="text-center text-gray-600">Loading customers...</p>}
        {error && <p className="text-center text-red-600">Error: {error}</p>}

        {/* Customer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((customer) => (
            <div
              key={customer.user_id}
              className="bg-white border rounded-2xl p-5 shadow hover:shadow-md transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                  <FiUser size={20} />
                </div>
                <h2 className="text-lg font-semibold text-gray-800">{customer.name}</h2>
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <FiMail className="text-blue-500" />
                <span>{customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <FiShoppingCart className="text-green-500" />
                <span>
                  Orders: <strong>{customer.orderCount}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No customers found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
