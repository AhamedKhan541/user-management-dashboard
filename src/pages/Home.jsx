import { useEffect, useMemo, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import Toolbar from "../components/Toolbar";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import Pagination from "../components/Pagination";
import FilterPopup from "../components/FilterPopup";
import Loader from "../components/Loader";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const [filters, setFilters] = useState({
  firstName: "",
  lastName: "",
  email: "",
  department: "",
});

  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");

      const data = response.data.map((user) => ({
        id: user.id,
        firstName: user.name.split(" ")[0],
        lastName: user.name.split(" ").slice(1).join(" "),
        email: user.email,
        department: [
          "IT",
          "HR",
          "Finance",
          "Sales",
          "Marketing",
        ][Math.floor(Math.random() * 5)],
      }));

      setUsers(data);
    } catch {
      alert("Unable to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = useMemo(() => {
    let data = [...users];

    data = data.filter(
      (user) =>
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.department.toLowerCase().includes(search.toLowerCase())
    );

    data = data.filter((user) => {
  return (
    user.firstName
      .toLowerCase()
      .includes(filters.firstName.toLowerCase()) &&
    user.lastName
      .toLowerCase()
      .includes(filters.lastName.toLowerCase()) &&
    user.email
      .toLowerCase()
      .includes(filters.email.toLowerCase()) &&
    user.department
      .toLowerCase()
      .includes(filters.department.toLowerCase())
  );
});

    if (sort === "asc") {
      data.sort((a, b) =>
        a.firstName.localeCompare(b.firstName)
      );
    }

    if (sort === "desc") {
      data.sort((a, b) =>
        b.firstName.localeCompare(a.firstName)
      );
    }

    return data;
  }, [users, search, sort,filters]);

  const indexLast = currentPage * rowsPerPage;
  const indexFirst = indexLast - rowsPerPage;

  const currentUsers = filteredUsers.slice(
    indexFirst,
    indexLast
  );

  const addUser = async (user) => {
    try {
      await api.post("/users", user);

      setUsers([
        {
          id: users.length + 1,
          ...user,
        },
        ...users,
      ]);
    } catch {
      alert("Failed");
    }
  };

  const editUser = async (updatedUser) => {
    try {
      await api.put(`/users/${updatedUser.id}`, updatedUser);

      setUsers(
        users.map((user) =>
          user.id === updatedUser.id
            ? updatedUser
            : user
        )
      );

      setSelectedUser(null);
    } catch {
      alert("Update failed");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;

    try {
      await api.delete(`/users/${id}`);

      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">

        <div className="topBar">

          <Toolbar
            search={search}
            setSearch={setSearch}
            sort={sort}
            setSort={setSort}
            openForm={() => {
              setSelectedUser(null);
              setShowForm(true);
            }}
          />

          <FilterPopup
            applyFilter={setFilters}
          />

        </div>

        <UserForm
          show={showForm}
          onClose={() => {
            setShowForm(false);
            setSelectedUser(null);
          }}
          addUser={addUser}
          editUser={editUser}
          selectedUser={selectedUser}
        />

        {loading ? (
          <Loader />
        ) : (
          <>
            <UserTable
              users={currentUsers}
              deleteUser={deleteUser}
              openEdit={(user) => {
                setSelectedUser(user);
                setShowForm(true);
              }}
            />

            <Pagination
              totalUsers={filteredUsers.length}
              rowsPerPage={rowsPerPage}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              setRowsPerPage={setRowsPerPage}
            />
          </>
        )}
      </div>
    </>
  );
}

export default Home;