import React, { useState } from "react";

const FilterPopup = ({ filters, onApply }) => {
  const [localFilters, setLocalFilters] = useState(filters || {});
  const [visible, setVisible] = useState(false);

  const handleChange = (field, value) => {
    setLocalFilters({ ...localFilters, [field]: value });
  };

  const handleApply = () => {
    onApply(localFilters);
    setVisible(false);
  };

  const handleClear = () => {
    const cleared = { firstName: "", lastName: "", email: "", department: "" };
    setLocalFilters(cleared);
    onApply(cleared);
    setVisible(false);
  };

  return (
    <div className="filter-popup-container">
      <button className="btn" onClick={() => setVisible(!visible)}>Filters</button>
      {visible && (
        <div className="filter-popup">
          <input type="text" placeholder="First Name" value={localFilters.firstName || ""} onChange={(e) => handleChange("firstName", e.target.value)} />
          <input type="text" placeholder="Last Name" value={localFilters.lastName || ""} onChange={(e) => handleChange("lastName", e.target.value)} />
          <input type="text" placeholder="Email" value={localFilters.email || ""} onChange={(e) => handleChange("email", e.target.value)} />
          <input type="text" placeholder="Department" value={localFilters.department || ""} onChange={(e) => handleChange("department", e.target.value)} />
          <div className="form-actions">
            <button className="btn" onClick={handleApply}>Apply</button>
            <button className="btn btn-secondary" onClick={handleClear}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPopup;
