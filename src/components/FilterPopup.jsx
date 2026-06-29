import { useState } from "react";

function FilterPopup({ applyFilter }) {
  const [show, setShow] = useState(false);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <button
        className="filterBtn"
        onClick={() => setShow(true)}
      >
        Filter
      </button>

      {show && (
        <div className="modal">
          <div className="modalForm">

            <h2>Filter Users</h2>

            <input
              name="firstName"
              placeholder="First Name"
              value={filters.firstName}
              onChange={handleChange}
            />

            <input
              name="lastName"
              placeholder="Last Name"
              value={filters.lastName}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email"
              value={filters.email}
              onChange={handleChange}
            />

            <input
              name="department"
              placeholder="Department"
              value={filters.department}
              onChange={handleChange}
            />

            <div className="buttons">
              <button
                onClick={() => {
                  applyFilter(filters);
                  setShow(false);
                }}
              >
                Apply
              </button>

              <button onClick={() => setShow(false)}>
                Close
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default FilterPopup;