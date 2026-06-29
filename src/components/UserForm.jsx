import { useEffect, useState } from "react";

function UserForm({
  show,
  onClose,
  addUser,
  editUser,
  selectedUser,
}) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (selectedUser) {
      setForm(selectedUser);
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });
    }
  }, [selectedUser]);

  if (!show) return null;

  const submit = (e) => {
    e.preventDefault();

    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.department
    ) {
      alert("Fill all fields");
      return;
    }

    if (selectedUser) {
      editUser(form);
    } else {
      addUser(form);
    }

    onClose();
  };

  return (
    <div className="modal">

      <form
        className="modalForm"
        onSubmit={submit}
      >

        <h2>
          {selectedUser ? "Edit User" : "Add User"}
        </h2>

        <input
          placeholder="First Name"
          value={form.firstName}
          onChange={(e) =>
            setForm({
              ...form,
              firstName: e.target.value,
            })
          }
        />

        <input
          placeholder="Last Name"
          value={form.lastName}
          onChange={(e) =>
            setForm({
              ...form,
              lastName: e.target.value,
            })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({
              ...form,
              department: e.target.value,
            })
          }
        />

        <div className="buttons">

          <button type="submit">
            Save
          </button>

          <button
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default UserForm;