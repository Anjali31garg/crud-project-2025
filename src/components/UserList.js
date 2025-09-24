import React from "react";

const UserList = ({ users, onEdit, onDelete, onSort, sortKey, sortDir }) => {
  const renderSortArrow = (key) => {
    if (sortKey !== key) return null;
    return sortDir === "asc" ? " ↑" : " ↓";
  };

  return (
    <table className="user-table">
      <thead>
        <tr>
          <th onClick={() => onSort("id")}>ID{renderSortArrow("id")}</th>
          <th onClick={() => onSort("firstName")}>First Name{renderSortArrow("firstName")}</th>
          <th onClick={() => onSort("lastName")}>Last Name{renderSortArrow("lastName")}</th>
          <th onClick={() => onSort("email")}>Email{renderSortArrow("email")}</th>
          <th onClick={() => onSort("department")}>Department{renderSortArrow("department")}</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="6" style={{ textAlign: "center" }}>No users found</td>
          </tr>
        ) : (
          users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.department}</td>
              <td>
                <button className="btn" onClick={() => onEdit(user)}>Edit</button>
                <button className="btn btn-danger" onClick={() => onDelete(user)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default UserList;
