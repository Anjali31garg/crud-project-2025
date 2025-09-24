import React, { useEffect, useState } from "react";
import { fetchUsers, createUser, updateUser, deleteUser } from "./api";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import FilterPopup from "./components/FilterPopup";
import Pagination from "./components/Pagination";
import "./styles.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sortKey, setSortKey] = useState("id");
  const [sortDir, setSortDir] = useState("asc");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await fetchUsers();
      // Map JSONPlaceholder data to match our structure
      const mapped = res.data.map((u) => ({
        id: u.id,
        firstName: u.name.split(" ")[0],
        lastName: u.name.split(" ").slice(1).join(" "),
        email: u.email,
        department: u.company?.name || "General",
      }));
      setUsers(mapped);
      setError("");
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (user) => {
    try {
      const res = await createUser(user);
      const newUser = { ...user, id: res.data.id || users.length + 1 };
      setUsers([...users, newUser]);
      setShowForm(false);
    } catch (err) {
      setError("Failed to add user.");
    }
  };

  const handleUpdate = async (user) => {
    try {
      await updateUser(user.id, user);
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
      setEditingUser(null);
      setShowForm(false);
    } catch (err) {
      setError("Failed to update user.");
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete ${user.firstName} ${user.lastName}?`)) return;
    try {
      await deleteUser(user.id);
      setUsers(users.filter((u) => u.id !== user.id));
    } catch (err) {
      setError("Failed to delete user.");
    }
  };

  const filteredUsers = users
  .filter((u) => {
    let match = true;
    if (search) match = `${u.firstName} ${u.lastName} ${u.email} ${u.department}`
      .toLowerCase().includes(search.toLowerCase());
    if (filters.firstName) match = match && u.firstName.toLowerCase().includes(filters.firstName.toLowerCase());
    if (filters.lastName) match = match && u.lastName.toLowerCase().includes(filters.lastName.toLowerCase());
    if (filters.email) match = match && u.email.toLowerCase().includes(filters.email.toLowerCase());
    if (filters.department) match = match && u.department.toLowerCase().includes(filters.department.toLowerCase());
    return match;
  })
  .sort((a, b) => {
    if (sortKey === "id") { // numeric sort
      return sortDir === "asc" ? a.id - b.id : b.id - a.id;
    } else { // string sort
      const valA = (a[sortKey] || "").toString().toLowerCase();
      const valB = (b[sortKey] || "").toString().toLowerCase();
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    }
  });


  const paginatedUsers = filteredUsers.slice((page - 1) * limit, page * limit);

  return (
    <div className="container">
      <h1>User Management App</h1>
      {error && <div className="error">{error}</div>}
      <div className="controls">
        <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button onClick={() => setShowForm(true)}>Add User</button>
        <button onClick={() => setFilters({})}>Clear Filters</button>
      </div>

      {showForm && (
        <UserForm
          initial={editingUser}
          onClose={() => { setShowForm(false); setEditingUser(null); }}
          onSubmit={editingUser ? handleUpdate : handleAdd}
        />
      )}

      <UserList
        users={paginatedUsers}
        onEdit={(user) => { setEditingUser(user); setShowForm(true); }}
        onDelete={handleDelete}
        onSort={(key) => {
          if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
          else { setSortKey(key); setSortDir("asc"); }
        }}
        sortKey={sortKey}
        sortDir={sortDir}
      />

      <Pagination
        total={filteredUsers.length}
        page={page}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={(l) => { setLimit(l); setPage(1); }}
      />

      <FilterPopup filters={filters} onApply={setFilters} />
    </div>
  );
}

export default App;
