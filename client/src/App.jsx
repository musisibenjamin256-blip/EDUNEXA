import { useEffect, useState } from "react";
import { api } from "./api";

const modules = {
  students: {
    title: "Students",
    fields: ["admissionNo", "firstName", "lastName", "otherNames", "gender", "guardianName", "guardianPhone", "guardianEmail", "address", "classId"]
  },
  staff: {
    title: "Staff",
    fields: ["staffNo", "firstName", "lastName", "email", "phone", "department", "jobTitle"]
  },
  classes: {
    title: "Classes",
    fields: ["name", "level", "stream", "year"]
  },
  subjects: {
    title: "Subjects",
    fields: ["code", "name"]
  },
  exams: {
    title: "Exams",
    fields: ["name", "term", "year", "examDate"]
  },
  "grading-scales": {
  title: "Grading Scales",
  fields: ["name", "minScore", "maxScore", "grade", "points"]
},
  "assessment-categories": {
    title: "Assessment Categories",
    fields: ["name", "description", "weight"]
  },
  books: {
    title: "Library",
    fields: ["isbn", "title", "author", "category", "copies"]
  },
  boarding: {
    title: "Boarding",
    fields: ["name", "gender", "capacity"]
  },
  transport: {
    title: "Transport",
    fields: ["registration", "description", "driverName", "route", "capacity"]
  },
  announcements: {
    title: "Announcements",
    fields: ["title", "body", "audience", "published"]
  },
  assignments: {
    title: "Assignments",
    fields: ["title", "subject", "className", "description", "dueDate"]
  }
};

const menu = [
  ["dashboard", "Dashboard"],
  ["students", "Students"],
  ["staff", "Staff"],
  ["classes", "Classes"],
  ["subjects", "Subjects"],
  ["exams", "Exams"],
  ["grading-scales", "Grading Scales"],
  ["assessment-categories", "Assessment Categories"],
  ["attendance", "Attendance"],
  ["fees", "School Fees"],
  ["books", "Library"],
  ["boarding", "Boarding"],
  ["transport", "Transport"],
  ["announcements", "Announcements"],
  ["assignments", "Assignments"]
];

const numberFields = [
  "year",
  "copies",
  "capacity",
  "amount",
  "minScore",
  "maxScore",
  "points",
  "weight"
];

function niceName(value) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, letter => letter.toUpperCase());
}

function displayValue(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") {
    if (value.firstName) return `${value.firstName} ${value.lastName || ""}`;
    return JSON.stringify(value);
  }
  return String(value);
}


function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="school-logo">EN</div>
          <h1>EduNexa</h1>
          <p>GLOBAL SCHOOL MANAGEMENT</p>
        </div>

        <div className="login-line" />

        <h2>Welcome Back</h2>
        <p className="muted">
          Sign in to access your school management portal.
        </p>

        <form onSubmit={submit}>
          {error && <div className="error">{error}</div>}

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="Enter your email address"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />

          <button className="primary full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In to EduNexa"}
          </button>
        </form>

        <p className="login-footer">
          Empowering Schools. Inspiring Excellence.
        </p>

        <p className="login-copyright">
          © {new Date().getFullYear()} EduNexa
        </p>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [activeInstitutionId, setActiveInstitutionId] = useState(
  localStorage.getItem("edunexa_institution_id") || ""
);
const [activeCampusId, setActiveCampusId] = useState(
  localStorage.getItem("edunexa_campus_id") || ""
);
const activeMembership = (user?.memberships || []).find(
  membership => membership.institutionId === activeInstitutionId
);
const staffRole = activeMembership?.role;

const canViewStaff = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "HR_MANAGER",
  "SECRETARY"
].includes(staffRole);

const canManageStaff = [
  "INSTITUTION_ADMIN",
  "DIRECTOR",
  "HEADTEACHER",
  "HR_MANAGER"
].includes(staffRole);

function handleInstitutionChange(institutionId) {
  const membership = (user?.memberships || []).find(
    item => item.institutionId === institutionId
  );

  if (!membership) return;

  const campuses = membership.campuses || [];
  const firstCampus = campuses[0] || null;

  setActiveInstitutionId(institutionId);
  setActiveCampusId(firstCampus?.id || "");

  localStorage.setItem("edunexa_institution_id", institutionId);

  if (firstCampus) {
    localStorage.setItem("edunexa_campus_id", firstCampus.id);
  } else {
    localStorage.removeItem("edunexa_campus_id");
  }

  setRows([]);
  setDashboard(null);
  setError("");
}

function handleCampusChange(campusId) {
  setActiveCampusId(campusId);

  if (campusId) {
    localStorage.setItem("edunexa_campus_id", campusId);
  } else {
    localStorage.removeItem("edunexa_campus_id");
  }

  setRows([]);
  setDashboard(null);
  setError("");
}
useEffect(() => {
  const memberships = user?.memberships || [];

  if (memberships.length === 0) return;

  const savedMembership = memberships.find(
    membership => membership.institutionId === activeInstitutionId
  );

  const selectedMembership = savedMembership || memberships[0];

  const campuses = selectedMembership.campuses || [];

  const savedCampus = campuses.find(
    campus => campus.id === activeCampusId
  );

  const selectedCampus = savedCampus || campuses[0] || null;

  setActiveInstitutionId(selectedMembership.institutionId);
  setActiveCampusId(selectedCampus?.id || "");

  localStorage.setItem(
    "edunexa_institution_id",
    selectedMembership.institutionId
  );

  if (selectedCampus) {
    localStorage.setItem("edunexa_campus_id", selectedCampus.id);
  } else {
    localStorage.removeItem("edunexa_campus_id");
  }
}, [user]);
  const [checking, setChecking] = useState(true);
  const [active, setActive] = useState("dashboard");
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [rows, setRows] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    async function checkUser() {
      const token = localStorage.getItem("chss_token");

      if (!token) {
        setChecking(false);
        return;
      }

      try {
        const currentUser = await api("/me");
        setUser(currentUser);
      } catch {
        localStorage.removeItem("chss_token");
        setUser(null);
      } finally {
        setChecking(false);
      }
    }

    checkUser();
  }, []);

  async function login(email, password) {
    const result = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    localStorage.setItem("chss_token", result.token);
    setUser({
  ...result.user,
  memberships: result.memberships || []
});
    setActive("dashboard");
  }

  function logout() {
    localStorage.removeItem("chss_token");
    setUser(null);
    setRows([]);
    setDashboard(null);
    setActive("dashboard");
  }

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const result = await api("/dashboard");
      setDashboard(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadRows(section = active) {
    setLoading(true);
    setError("");
    setRows([]);

    try {
      const result = await api(section === "boarding" ? "/boarding/houses" : `/${section}`);
      setRows(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(err.message || "Could not load records.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  if (!user || !activeInstitutionId) return;

  if (active === "dashboard") {
    loadDashboard();
  } else {
    loadRows(active);
  }
}, [user, active, activeInstitutionId, activeCampusId]);
  function openForm() {
    setForm(active === "boarding" ? { gender: "MALE" } : {});
    setShowForm(true);
    setError("");
  }

  function updateField(name, value) {
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function prepareData(data) {
    const result = { ...data };

    for (const field of numberFields) {
      if (result[field] !== undefined && result[field] !== "") {
        result[field] = Number(result[field]);
      }
    }

    for (const field of ["examDate", "dueDate"]) {
      if (result[field]) {
        result[field] = new Date(result[field]).toISOString();
      }
    }

    if (result.published !== undefined) {
      result.published = Boolean(result.published);
    }

    return result;
  }

  async function saveRecord(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const data = prepareData(form);

      if (active === "classes") {
        const allowedFields = ["name", "level", "stream", "year"];
        for (const key of Object.keys(data)) {
          if (!allowedFields.includes(key)) {
            delete data[key];
          }
        }
      }
      if (active === "grading-scales") {
  for (const key of Object.keys(data)) {
    if (!["name", "minScore", "maxScore", "grade", "points"].includes(key)) {
      delete data[key];
    }
  }
}

      if (active === "assessment-categories") {
        const allowedFields = ["name", "description", "weight"];
        for (const key of Object.keys(data)) {
          if (!allowedFields.includes(key)) {
            delete data[key];
          }
        }
      }

      if (active === "boarding") {
        const houseData = {
  name: data.name,
  capacity: Number(data.capacity)
};

        if (!editingId) {
          houseData.gender = data.gender;
        }

        await api(
          editingId ? `/boarding/houses/${editingId}` : "/boarding/houses",
          {
            method: editingId ? "PATCH" : "POST",
            body: JSON.stringify(houseData)
          }
        );
      } else if (editingId) {
  await api(`/${active}/${editingId}`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
} else if (active === "attendance") {
  await api("/attendance", {
    method: "POST",
    body: JSON.stringify(data)
  });
} else if (active === "fees") {
  await api("/fees", {
    method: "POST",
    body: JSON.stringify(data)
  });
} else {
  await api(`/${active}`, {
    method: "POST",
    body: JSON.stringify(data)
  });
}
      setShowForm(false);
      setForm({});
setEditingId(null);

      if (active === "dashboard") {
        await loadDashboard();
      } else {
        await loadRows(active);
      }
    } catch (err) {
      setError(err.message || "Could not save the record.");
    } finally {
      setSaving(false);
    }
  }

  function editRecord(row) {
  setEditingId(row.id);
  setForm({ ...row });
  setShowForm(true);
  setError("");
}
  async function archiveRecord(id) {
    if (!window.confirm("Archive this grading scale? It will be hidden from active grading scales, but its history will be retained.")) return;

    try {
      await api(`/grading-scales/${id}/archive`, { method: "POST" });
      await loadRows("grading-scales");
    } catch (err) {
      setError(err.message || "Could not archive the grading scale.");
    }
  }
  async function archiveAssessmentCategory(id) {
    if (!window.confirm("Archive this assessment category? It will be hidden from active categories, but its history will be retained.")) return;

    try {
      await api(`/assessment-categories/${id}/archive`, { method: "POST" });
      await loadRows("assessment-categories");
    } catch (err) {
      setError(err.message || "Could not archive the assessment category.");
    }
  }

  async function archiveStaffRecord(id) {
    if (!window.confirm("Archive this staff member? The staff record will be retained in the institution's history.")) return;

    try {
      await api(`/staff/${id}/archive`, { method: "POST" });
      await loadRows("staff");
    } catch (err) {
      setError(err.message || "Could not archive the staff record.");
    }
  }

    async function archiveClassRecord(id) {
    if (!window.confirm("Archive this class? It will be removed from active classes, but its history will be retained.")) return;

    try {
      await api(`/classes/${id}/archive`, { method: "POST" });
      await loadRows("classes");
    } catch (err) {
      setError(err.message || "Could not archive the class.");
    }
  }
async function deactivateBoardingHouse(id) {
    if (!window.confirm("Deactivate this boarding house? Its history and existing assignments will be retained.")) return;

    try {
      await api(`/boarding/houses/${id}/deactivate`, { method: "POST" });
      await loadRows("boarding");
    } catch (err) {
      setError(err.message || "Could not deactivate the boarding house.");
    }
  }
async function deleteRecord(id) {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    try {
      await api(`/${active}/${id}`, { method: "DELETE" });
      await loadRows(active);
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredRows = rows.filter(row =>
    Object.values(row).some(value =>
      displayValue(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  if (checking) {
    return <div className="loading-screen">Loading Caring Heart System...</div>;
  }

  if (!user) {
    return (
      <>
        <style>{styles}</style>
        <Login onLogin={login} />
      </>
    );
  }

  const currentModule = modules[active];
  const specialFields = {
    attendance: ["studentId", "date", "status", "remarks"],
    fees: ["studentId", "description", "term", "year", "amount"]
  };

  const fields = currentModule
    ? currentModule.fields
    : specialFields[active] || [];

  return (
    <>
      <style>{styles}</style>

      <div className="appout">
        <aside className="sidebar">
          <div className="brand">
  <div className="brand-icon">EN</div>
  <div>
    <strong>EduNexa</strong>
    <small>Global School Management</small>
  </div>
</div>

          <div className="menu-heading">MAIN MENU</div>


<nav>
  {menu
    .filter(([key]) => !["exams", "grading-scales", "assessment-categories"].includes(key) && (key !== "staff" || canViewStaff))
    .map(([key, label]) => (
      <button
        key={key}
        className={`menu-item ${active === key ? "selected" : ""}`}
        onClick={() => {
          setActive(key);
          setSearch("");
          setShowForm(false);
          setError("");
        }}
      >
        <span>{label}</span>
        {active === key && <span>›</span>}
      </button>
    ))}

  <button
    className={`menu-item ${
      ["exams", "grading-scales", "assessment-categories"].includes(active) ? "selected" : ""
    }`}
    onClick={() => setAcademicsOpen(!academicsOpen)}
  >
    <span>Academics</span>
    <span>{academicsOpen ? "⌄" : "›"}</span>
  </button>

  {academicsOpen && (
    <div className="academic-submenu">
      {[
        ["assessment-categories", "Assessment Categories"],
        ["grading-scales", "Grading Scales"],
        ["exams", "Exams"]
      ].map(([key, label]) => (
        <button
          key={key}
          className={`menu-item ${active === key ? "selected" : ""}`}
          onClick={() => {
            setActive(key);
            setSearch("");
            setShowForm(false);
            setError("");
          }}
        >
          <span>{label}</span>
          {active === key && <span>›</span>}
        </button>
      ))}
    </div>
  )}
</nav>

          <div className="sidebar-bottom">
            <small>Be known by good fruits</small>
            <button className="logout-button" onClick={logout}>
              Sign Out
            </button>
          </div>
        </aside>

        <main className="main-area">

<header className="topbar">
  <div>
    <h2>{menu.find(item => item[0] === active)?.[1]}</h2>
    <p>Manage your school operations efficiently.</p>
  </div>

  <div className="topbar-right">
    {user?.memberships?.length > 0 && (
      <div className="institution-switcher">
        <label htmlFor="institution-select">INSTITUTION</label>
        <select
          id="institution-select"
          value={activeInstitutionId}
          onChange={e => handleInstitutionChange(e.target.value)}
        >
          {user.memberships.map(membership => (
            <option
              key={membership.institutionId}
              value={membership.institutionId}
            >
              {membership.institution?.name || "Institution"}
            </option>
          ))}
        </select>
      </div>
    )}

    {activeMembership?.campuses?.length > 0 && (
      <div className="institution-switcher">
        <label htmlFor="campus-select">CAMPUS</label>
        <select
          id="campus-select"
          value={activeCampusId}
          onChange={e => handleCampusChange(e.target.value)}
        >
          {activeMembership.campuses.map(campus => (
            <option key={campus.id} value={campus.id}>
              {campus.name}
            </option>
          ))}
        </select>
      </div>
    )}

    <div className="profile">
      <div className="avatar">
        {(user.name || "U").charAt(0).toUpperCase()}
      </div>
      <div>
        <strong>{user.name}</strong>
        <small>{niceName(user.role || "user")}</small>
      </div>
    </div>
  </div>
</header>

          <section className="content">
            {error && (
              <div className="error">
                {error}
                <button onClick={() => setError("")}>×</button>
              </div>
            )}

            {active === "dashboard" && (
              <Dashboard
                data={dashboard}
                loading={loading}
                onNavigate={setActive}
              />
            )}

            {active === "boarding" ? (
              <BoardingWorkspace
                houses={rows}
                onAddHouse={openForm}
                onEditHouse={editRecord}
                onDeactivateHouse={deactivateBoardingHouse}
              />
            ) : active !== "dashboard" && (
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h2>{menu.find(item => item[0] === active)?.[1]}</h2>
                    <p>Manage Caring Heart school records</p>
                  </div>

                  {active !== "attendance" && active !== "fees" && (active !== "staff" || canManageStaff) && (
                    <button className="primary" onClick={openForm}>
                      + Add New
                    </button>
                  )}

                  {(active === "attendance" || active === "fees") && (
                    <button className="primary" onClick={openForm}>
                      + Add Record
                    </button>
                  )}
                </div>

                <div className="table-tools">
                  <input
                    placeholder="Search records..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  <button className="secondary" onClick={() => loadRows(active)}>
                    Refresh
                  </button>
                </div>

                {loading ? (
                  <div className="empty">Loading records...</div>
                ) : filteredRows.length === 0 ? (
                  <div className="empty">
                    <div className="empty-icon"></div>
                    <h3>No records found</h3>
                    <p>Records will appear here when they are available.</p>
                  </div>
                ) : (
                  <div className="table-wrapper">
                    <table>
                      <thead>
                        <tr>
                          {(active === "classes"
                            ? ["name", "level", "stream", "year"]
                            : active === "assessment-categories"
                              ? ["name", "description", "weight"]
                              : Object.keys(filteredRows[0]).filter(key => !["passwordHash"].includes(key)).slice(0, 7)
                          ).map(key => (
                            <th key={key}>{niceName(key)}</th>
                          ))}
                          {modules[active] && (active !== "staff" || canManageStaff) && <th>Action</th>}
                        </tr>
                      </thead>

                      <tbody>
                        {filteredRows.map((row, index) => (
                          <tr key={row.id || index}>
                            {(active === "classes"
                              ? ["name", "level", "stream", "year"]
                              : active === "assessment-categories"
                                ? ["name", "description", "weight"]
                                : Object.keys(row).filter(key => !["passwordHash"].includes(key)).slice(0, 7)
                            ).map(key => (
                              <td key={key}>
                                {displayValue(row[key])}
                              </td>
                            ))}
                            {modules[active] && (active !== "staff" || canManageStaff) && (
                              <td>
                                {active === "staff" ? (
                                  <>
                                    <button className="secondary" onClick={() => editRecord(row)}>
                                      Edit
                                    </button>
                                    <button className="secondary" onClick={() => archiveStaffRecord(row.id)}>
                                      Archive
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button className="secondary" onClick={() => editRecord(row)}>
                                      Edit
                                    </button>
                                    {active === "classes" ? (
                                      <button className="secondary" onClick={() => archiveClassRecord(row.id)}>
                                        Archive
                                      </button>
                                    ) : active === "boarding" ? (
                                      row.status === "ACTIVE" ? (
                                        <button className="secondary" onClick={() => deactivateBoardingHouse(row.id)}>
                                          Deactivate
                                        </button>
                                      ) : (
                                        <span>Inactive</span>
                                      )
                                    ) : active === "grading-scales" ? (
                                      <button className="secondary" onClick={() => archiveRecord(row.id)}>
                                        Archive
                                      </button>
                                    ) : active === "assessment-categories" ? (
                                      <button className="secondary" onClick={() => archiveAssessmentCategory(row.id)}>
                                        Archive
                                      </button>
                                    ) : (
                                      <button className="delete-button" onClick={() => deleteRecord(row.id)}>
                                        Delete
                                      </button>
                                    )}
                                  </>
                                )}
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        </main>
      </div>

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={saveRecord}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit" : "Add"} {menu.find(item => item[0] === active)?.[1]}</h2>
                <p>Enter the required information below.</p>
              </div>
              <button type="button" onClick={() => setShowForm(false)}>×</button>
            </div>

            <div className="form-grid">
              {fields.map(field => (
                <div className="form-field" key={field}>
                  <label>{niceName(field)}</label>

                  {field === "gender" && active === "boarding" ? (
                    <select
                      value={form[field] || "MALE"}
                      onChange={e => updateField(field, e.target.value)}
                      disabled={Boolean(editingId)}
                      required
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  ) : field === "published" ? (
                    <select
                      value={form[field] ?? "false"}
                      onChange={e => updateField(field, e.target.value === "true")}
                    >
                      <option value="false">No</option>
                      <option value="true">Yes</option>
                    </select>
                  ) : field === "body" || field === "description" || field === "remarks" ? (
                    <textarea
                      value={form[field] || ""}
                      onChange={e => updateField(field, e.target.value)}
                      required
                    />
                  ) : field === "status" && active === "attendance" ? (
                    <select
                      value={form[field] || "PRESENT"}
                      onChange={e => updateField(field, e.target.value)}
                    >
                      <option value="PRESENT">Present</option>
                      <option value="ABSENT">Absent</option>
                      <option value="LATE">Late</option>
                      <option value="EXCUSED">Excused</option>
                    </select>
                  ) : (
                    <input
                      type={
                        numberFields.includes(field) ? "number" :
                        field.toLowerCase().includes("email") ? "email" :
                        field.toLowerCase().includes("date") ? "date" :
                        "text"
                      }
                      value={form[field] ?? ""}
                      onChange={e => updateField(field, e.target.value)}
required={!["otherNames", "guardianEmail", "address", "remarks", "points"].includes(field)}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button className="primary" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Update Record" : "Save Record"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function BoardingWorkspace({ houses, onAddHouse, onEditHouse, onDeactivateHouse }) {
  const [tab, setTab] = useState("overview");
  const [assignments, setAssignments] = useState([]);
  const [eligible, setEligible] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedHouse, setSelectedHouse] = useState("");
  const [notes, setNotes] = useState("");
  const [transferId, setTransferId] = useState("");
  const [transferHouse, setTransferHouse] = useState("");
  const [transferNotes, setTransferNotes] = useState("");
  const [history, setHistory] = useState([]);
  const [historyStudent, setHistoryStudent] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [assignmentData, eligibleData] = await Promise.all([
        api("/boarding/assignments"),
        api("/boarding/eligible-students")
      ]);
      setAssignments(Array.isArray(assignmentData) ? assignmentData : []);
      setEligible(Array.isArray(eligibleData) ? eligibleData : []);
    } catch (err) {
      setError(err.message || "Could not load boarding records.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const activeAssignments = assignments.filter(item => item.status === "ACTIVE");
  const activeHouses = houses.filter(house => house.status === "ACTIVE");
  const selectedLearner = eligible.find(student => student.id === selectedStudent);

  const compatibleHouses = activeHouses.filter(house =>
    selectedLearner &&
    house.gender === selectedLearner.gender &&
    Number(house.available) > 0
  );

  async function assignLearner(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await api("/boarding/assignments", {
        method: "POST",
        body: JSON.stringify({
          studentId: selectedStudent,
          boardingHouseId: selectedHouse,
          notes
        })
      });
      setSelectedStudent("");
      setSelectedHouse("");
      setNotes("");
      setMessage("Learner successfully assigned to a boarding house.");
      await loadData();
    } catch (err) {
      setError(err.message || "Could not assign learner.");
    } finally {
      setSaving(false);
    }
  }

  async function transferLearner(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await api(`/boarding/assignments/${transferId}/transfer`, {
        method: "POST",
        body: JSON.stringify({
          targetBoardingHouseId: transferHouse,
          notes: transferNotes
        })
      });
      setTransferId("");
      setTransferHouse("");
      setTransferNotes("");
      setMessage("Learner successfully transferred.");
      await loadData();
    } catch (err) {
      setError(err.message || "Could not transfer learner.");
    } finally {
      setSaving(false);
    }
  }

  async function dischargeLearner(assignment) {
    const learnerName = `${assignment.student?.firstName || ""} ${assignment.student?.lastName || ""}`.trim();
    if (!window.confirm(`Discharge ${learnerName || "this learner"} from boarding?`)) return;
    setError("");
    setMessage("");
    try {
      await api(`/boarding/assignments/${assignment.id}/discharge`, {
        method: "POST",
        body: JSON.stringify({})
      });
      setMessage("Learner successfully discharged. Assignment history has been retained.");
      await loadData();
    } catch (err) {
      setError(err.message || "Could not discharge learner.");
    }
  }

  async function loadHistory(studentId) {
    setHistoryStudent(studentId);
    setHistory([]);
    if (!studentId) return;
    setError("");
    try {
      const result = await api(`/boarding/students/${studentId}/history`);
      setHistory(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(err.message || "Could not load learner history.");
    }
  }

  const learnerName = student =>
    [student?.firstName, student?.otherNames, student?.lastName].filter(Boolean).join(" ");

  const dateText = value =>
    value ? new Date(value).toLocaleDateString() : "Ã¢â‚¬â€";

  return (
    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Boarding Management</h2>
          <p>Manage boarding houses, learner placements and resident history</p>
        </div>
        <button className="secondary" onClick={loadData} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {message && <div className="boarding-message">{message}</div>}

      <div className="boarding-tabs">
        {[
          ["overview", "Overview"],
          ["houses", "Houses"],
          ["assign", "Assign Learner"],
          ["residents", "Residents"],
          ["history", "History"]
        ].map(([key, label]) => (
          <button
            key={key}
            className={tab === key ? "boarding-tab active" : "boarding-tab"}
            onClick={() => { setTab(key); setError(""); setMessage(""); }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="boarding-stats">
          <div className="boarding-stat">
            <span>Boarding Houses</span>
            <strong>{houses.length}</strong>
          </div>
          <div className="boarding-stat">
            <span>Active Residents</span>
            <strong>{activeAssignments.length}</strong>
          </div>
          <div className="boarding-stat">
            <span>Available Learners</span>
            <strong>{eligible.length}</strong>
          </div>
          <div className="boarding-stat">
            <span>Available Beds</span>
            <strong>{activeHouses.reduce((total, house) => total + Number(house.available || 0), 0)}</strong>
          </div>
        </div>
      )}

      {tab === "houses" && (
        <>
          <div className="boarding-section-heading">
            <div>
              <h3>Boarding Houses</h3>
              <p>Manage house capacity and availability</p>
            </div>
            <button className="primary" onClick={onAddHouse}>+ Add House</button>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>House</th><th>Gender</th><th>Capacity</th>
                  <th>Occupied</th><th>Available</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {houses.map(house => (
                  <tr key={house.id}>
                    <td>{house.name}</td>
                    <td>{house.gender}</td>
                    <td>{house.capacity}</td>
                    <td>{house.occupied}</td>
                    <td>{house.available}</td>
                    <td>{house.status}</td>
                    <td>
                      <button className="secondary" onClick={() => onEditHouse(house)}>Edit</button>
                      {house.status === "ACTIVE" ? (
                        <button className="secondary" onClick={() => onDeactivateHouse(house.id)}>Deactivate</button>
                      ) : "Inactive"}
                    </td>
                  </tr>
                ))}
                {houses.length === 0 && (
                  <tr><td colSpan="7">No boarding houses found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "assign" && (
        <form onSubmit={assignLearner} className="boarding-form">
          <h3>Assign a Learner</h3>
          <p>Only active learners without an active boarding placement are listed.</p>
          <label>Learner</label>
          <select required value={selectedStudent} onChange={event => {
            setSelectedStudent(event.target.value);
            setSelectedHouse("");
          }}>
            <option value="">Select learner</option>
            {eligible.map(student => (
              <option key={student.id} value={student.id}>
                {learnerName(student)} Ã¢â‚¬â€ {student.admissionNo}
              </option>
            ))}
          </select>
          <label>Compatible Boarding House</label>
          <select required value={selectedHouse} onChange={event => setSelectedHouse(event.target.value)}>
            <option value="">Select house</option>
            {compatibleHouses.map(house => (
              <option key={house.id} value={house.id}>
                {house.name} Ã¢â‚¬â€ {house.available} beds available
              </option>
            ))}
          </select>
          {selectedLearner && compatibleHouses.length === 0 && (
            <p className="boarding-hint">No active house currently has available capacity for this learner's gender.</p>
          )}
          <label>Notes (optional)</label>
          <textarea value={notes} onChange={event => setNotes(event.target.value)} maxLength={1000} />
          <button className="primary" disabled={saving || !selectedStudent || !selectedHouse}>
            {saving ? "Assigning..." : "Assign Learner"}
          </button>
        </form>
      )}

      {tab === "residents" && (
        <>
          <h3>Active Boarding Residents</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Learner</th><th>Admission No.</th><th>House</th><th>Assigned</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {activeAssignments.map(item => (
                  <tr key={item.id}>
                    <td>{learnerName(item.student)}</td>
                    <td>{item.student?.admissionNo || "Ã¢â‚¬â€"}</td>
                    <td>{item.boardingHouse?.name || "Ã¢â‚¬â€"}</td>
                    <td>{dateText(item.assignedAt)}</td>
                    <td>
                      <button className="secondary" onClick={() => {
                        setTransferId(item.id);
                        setTransferHouse("");
                        setTransferNotes("");
                      }}>Transfer</button>
                      <button className="secondary" onClick={() => dischargeLearner(item)}>Discharge</button>
                    </td>
                  </tr>
                ))}
                {activeAssignments.length === 0 && (
                  <tr><td colSpan="5">There are no active boarding residents.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {transferId && (
            <form className="boarding-form" onSubmit={transferLearner}>
              <h3>Transfer Learner</h3>
              <label>Destination House</label>
              <select required value={transferHouse} onChange={event => setTransferHouse(event.target.value)}>
                <option value="">Select destination</option>
                {activeHouses.filter(house => {
                  const assignment = assignments.find(item => item.id === transferId);
                  return assignment &&
                    house.gender === assignment.student?.gender &&
                    house.id !== assignment.boardingHouse?.id &&
                    Number(house.available) > 0;
                }).map(house => (
                  <option key={house.id} value={house.id}>
                    {house.name} Ã¢â‚¬â€ {house.available} beds available
                  </option>
                ))}
              </select>
              <label>Transfer Notes (optional)</label>
              <textarea value={transferNotes} onChange={event => setTransferNotes(event.target.value)} maxLength={1000} />
              <button className="primary" disabled={saving || !transferHouse}>
                {saving ? "Transferring..." : "Confirm Transfer"}
              </button>
              <button type="button" className="secondary" onClick={() => setTransferId("")}>Cancel</button>
            </form>
          )}
        </>
      )}

      {tab === "history" && (
        <div className="boarding-form">
          <h3>Learner Boarding History</h3>
          <label>Select Learner</label>
          <select value={historyStudent} onChange={event => loadHistory(event.target.value)}>
            <option value="">Select learner</option>
            {assignments.map(item => item.student).filter((student, index, all) =>
              student && all.findIndex(other => other?.id === student.id) === index
            ).map(student => (
              <option key={student.id} value={student.id}>{learnerName(student)} Ã¢â‚¬â€ {student.admissionNo}</option>
            ))}
          </select>
          {history.length > 0 ? (
            <div className="table-wrapper">
              <table>
                <thead><tr><th>House</th><th>Status</th><th>Assigned</th><th>Ended</th><th>Notes</th></tr></thead>
                <tbody>
                  {history.map(item => (
                    <tr key={item.id}>
                      <td>{item.boardingHouse?.name || "Ã¢â‚¬â€"}</td>
                      <td>{item.status}</td>
                      <td>{dateText(item.assignedAt)}</td>
                      <td>{dateText(item.endedAt)}</td>
                      <td>{item.notes || "Ã¢â‚¬â€"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : historyStudent ? <p>No boarding history found for this learner.</p> : null}
        </div>
      )}
    </div>
  );
}
function Dashboard({ data, loading, onNavigate }) {
  if (loading && !data) {
    return <div className="empty">Loading dashboard...</div>;
  }

  const stats = [
    ["Total Students", data?.students ?? 0, "students"],
    ["Teaching & Support Staff", data?.staff ?? 0, "staff"],
    ["Classes", data?.classes ?? 0, "classes"],
    ["Unpaid Invoices", data?.unpaidInvoices ?? 0, "fees"]
  ];

    return (
    <div className="dashboard">
      <div className="welcome-banner">
        <div>
          <span>EDUNEXA SCHOOL MANAGEMENT</span>
          <h1>School Administration Dashboard</h1>
          <p>Manage your school operations from one central platform.</p>
        </div>
        <div className="welcome-mark">CH</div>
      </div>

      <div className="stats-grid">
        {stats.map(([label, value, destination]) => (
          <button
            className="stat-card"
            key={label}
            onClick={() => onNavigate(destination)}
          >
            <span>{label}</span>
            <strong>{value}</strong>
            <small>View records</small>
          </button>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <h2>Quick Access</h2>
          <p className="muted">Frequently used school modules</p>
          <div className="quick-grid">
            {[
              ["students", "Students"],
              ["staff", "Staff"],
              ["attendance", "Attendance"],
              ["fees", "School Fees"],
              ["exams", "Examinations"],
              ["announcements", "Announcements"]
            ].map(([key, label]) => (
              <button
                className="quick-link"
                key={key}
                onClick={() => onNavigate(key)}
              >
                <strong>{label}</strong>
                <span>Open module</span>
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2>Recent Announcements</h2>
          {!data?.announcements?.length ? (
            <p className="muted">No published announcements yet.</p>
          ) : (
            data.announcements.map(item => (
              <div className="notice" key={item.id}>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="panel recent-panel">
        <h2>Recently Registered Students</h2>
        {!data?.recentStudents?.length ? (
          <p className="muted">No student records available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Admission Number</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                </tr>
              </thead>
              <tbody>
                {data.recentStudents.map((student, index) => (
                  <tr key={student.admissionNo || index}>
                    <td>{student.admissionNo}</td>
                    <td>{student.firstName}</td>
                    <td>{student.lastName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = `
* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #f4f6fa; color: #202b3c; }
button, input, select, textarea { font: inherit; }
button { cursor: pointer; }
.loading-screen { min-height: 100vh; display: grid; place-items: center; font-size: 18px; color: #243b60; }

.login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; background: linear-gradient(135deg, #102d4f, #176b57); }
.login-card { width: 100%; max-width: 420px; background: white; padding: 38px; border-radius: 16px; box-shadow: 0 20px 55px #0003; }
.school-logo, .brand-icon { display: grid; place-items: center; background: #e68a20; color: white; font-weight: 800; border-radius: 12px; }
.school-logo { width: 65px; height: 65px; font-size: 23px; margin: 0 auto 14px; }
.login-card h1, .login-card h2, .login-card p { text-align: center; }
.login-card h1 { margin: 0; color: #153b55; }
.login-card h2 { margin: 25px 0 8px; }
.muted, .login-card .muted { color: #7b8797; font-size: 13px; }
.login-line { height: 1px; background: #e9edf2; margin-top: 25px; }
.login-card label, .form-field label { display: block; font-size: 13px; font-weight: 700; margin: 15px 0 7px; }
.login-card input, .form-field input, .form-field select, .form-field textarea, .table-tools input { width: 100%; border: 1px solid #dce2e9; border-radius: 7px; padding: 12px; outline: none; background: white; }
input:focus, select:focus, textarea:focus { border-color: #247a61; }
.primary { border: 0; border-radius: 7px; padding: 11px 17px; background: #176b57; color: white; font-weight: 700; }
.primary:hover { background: #105642; }
.primary:disabled { opacity: .6; cursor: wait; }
.full { width: 100%; margin-top: 22px; }
.login-footer { color: #b57626; font-weight: 700; margin-top: 25px; }
.error { background: #fff0f0; border: 1px solid #f3c4c4; color: #a12e2e; padding: 12px; border-radius: 7px; margin-bottom: 15px; font-size: 13px; }
.error button { float: right; border: 0; background: transparent; font-size: 18px; color: inherit; }

.app-layout { min-height: 100vh; display: flex; }
/* EDUNEXA PREMIUM SIDEBAR */

.sidebar {
  width: 255px;
  background: linear-gradient(180deg, #102B46 0%, #142E42 55%, #0D2438 100%);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 24px 15px;
  flex-shrink: 0;
  box-shadow: 5px 0 20px rgba(16, 43, 70, 0.10);
}
.brand { display: flex; align-items: center; gap: 11px; padding: 5px 8px 28px; }
/* EDUNEXA PREMIUM BRAND ICON */

.brand-icon {
  width: 48px;
  height: 48px;
  font-size: 19px;
  font-weight: 900;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, #087E78, #25B5A5);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 14px;
  box-shadow: 0 5px 15px rgba(8, 126, 120, 0.3);
  letter-spacing: -1px;
}
/* EDUNEXA PREMIUM BRAND TEXT */

.brand strong,
.brand small {
  display: block;
}

.brand strong {
  font-size: 19px;
  font-weight: 850;
  color: #ffffff;
  letter-spacing: -0.5px;
  margin-bottom: 5px;
}

.brand small {
  font-size: 10px;
  font-weight: 600;
  color: #8FD8CE;
  letter-spacing: 0.5px;
  line-height: 1.5;
}
.brand small { color: #b8c7d2; margin-top: 4px; font-size: 11px; }
/* EDUNEXA MENU SECTION LABEL */

.menu-heading {
  color: #8FD8CE;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  padding: 22px 12px 12px;
  text-transform: uppercase;
}
.sidebar nav { display: flex; flex-direction: column; gap: 4px; }
/* EDUNEXA PREMIUM NAVIGATION MENU */

.menu-item {
  width: 100%;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: #D6E1E8;
  text-align: left;
  padding: 13px 14px;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.25s ease;
}

.menu-item:hover {
  background: rgba(8, 126, 120, 0.22);
  color: #ffffff;
  border-color: rgba(8, 126, 120, 0.35);
  transform: translateX(3px);
}

.menu-item.selected {
  background: linear-gradient(100deg, #087E78, #15958A);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 5px 14px rgba(8, 126, 120, 0.25);
  font-weight: 750;
}
.sidebar-bottom { margin-top: auto; padding: 20px 8px 5px; color: #b7c7d1; font-size: 11px; }
/* EDUNEXA PREMIUM SIGN OUT BUTTON */

.logout-button {
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
  margin-top: 15px;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.25s ease;
}

.logout-button:hover {
  background: #B83245;
  border-color: #B83245;
  color: #ffffff;
  box-shadow: 0 5px 14px rgba(184, 50, 69, 0.25);
}


.main-area { flex: 1; min-width: 0; }
.topbar { min-height: 85px; background: white; display: flex; align-items: center; justify-content: space-between; padding: 17px 30px; border-bottom: 1px solid #e7ebef; }
.topbar h2 {
  margin: 0 0 5px;
  font-size: 22px;
  font-weight: 800;
  color: #173F68;
  letter-spacing: -0.4px;
}
.topbar p {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #087E78;
  letter-spacing: 0.2px;
}
.profile { display: flex; align-items: center; gap: 10px; }
.profile strong, .profile small { display: block; }
.profile strong { font-size: 12px; }
.profile small { font-size: 11px; color: #8994a2; margin-top: 4px; }
.avatar { width: 38px; height: 38px; border-radius: 50%; background: #e8f2ec; color: #176b57; display: grid; place-items: center; font-weight: 800; }

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.institution-switcher {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 150px;
}

.institution-switcher label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #087E78;
}

.institution-switcher select {
  min-width: 150px;
  max-width: 220px;
  padding: 9px 30px 9px 11px;
  border: 1px solid #dce7eb;
  border-radius: 8px;
  background: #f7fafc;
  color: #173F68;
  font-size: 12px;
  font-weight: 700;
  outline: none;
  cursor: pointer;
}

.institution-switcher select:focus {
  border-color: #087E78;
  box-shadow: 0 0 0 3px rgba(8, 126, 120, 0.10);
}

@media (max-width: 700px) {
  .topbar {
    flex-wrap: wrap;
    gap: 14px;
  }

  .topbar-right {
    width: 100%;
    flex-wrap: wrap;
    gap: 10px;
  }

  .institution-switcher {
    flex: 1;
    min-width: 130px;
  }

  .institution-switcher select {
    width: 100%;
    max-width: none;
  }
}

.content { padding: 27px; max-width: 1600px; margin: auto; }
.welcome-banner { background: linear-gradient(110deg, #153c53, #176b57); border-radius: 13px; padding: 28px 32px; color: white; display: flex; justify-content: space-between; align-items: center; }
.welcome-banner span { font-size: 10px; letter-spacing: 1.5px; color: #d7e7dd; }
.welcome-banner h1 { font-size: 24px; margin: 12px 0 8px; }
.welcome-banner p { margin: 0; color: #d9e6e2; font-size: 13px; }
.welcome-mark { font-size: 42px; font-weight: 900; color: #ffffff55; padding: 10px; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 17px; margin: 22px 0; }
.stat-card { text-align: left; border: 1px solid #e8edf1; background: white; border-radius: 11px; padding: 20px; box-shadow: 0 3px 10px #172e4208; }
.stat-card:hover { border-color: #176b57; transform: translateY(-2px); }
.stat-card span, .stat-card strong, .stat-card small { display: block; }
.stat-card span { color: #758292; font-size: 12px; }
.stat-card strong { font-size: 29px; color: #173c52; margin: 12px 0; }
.stat-card small { color: #176b57; font-size: 11px; }
.dashboard-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 18px; }
.panel { background: white; border: 1px solid #e8edf1; border-radius: 11px; padding: 22px; margin-bottom: 18px; min-width: 0; }
.panel h2 { font-size: 17px; margin: 0 0 8px; color: #193b50; }
.quick-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 18px; }
.quick-link { border: 1px solid #e7ecef; background: #fbfcfd; text-align: left; padding: 14px; border-radius: 8px; }
.quick-link:hover { background: #edf6f1; border-color: #b7d6c5; }
.quick-link strong, .quick-link span { display: block; }
.quick-link strong { color: #24485a; font-size: 13px; }
.quick-link span { color: #82908d; font-size: 11px; margin-top: 8px; }
.notice { border-bottom: 1px solid #edf0f3; padding: 12px 0; }
.notice strong { font-size: 13px; }
.notice p { font-size: 12px; color: #758292; line-height: 1.5; }
.recent-panel { margin-top: 18px; }

.panel-heading { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin-bottom: 20px; }
.panel-heading h2 { margin: 0 0 6px; }
.panel-heading p { color: #8994a2; font-size: 12px; margin: 0; }
.table-tools { display: flex; gap: 10px; margin-bottom: 16px; }
.table-tools input { max-width: 330px; }
.secondary { background: #f1f4f6; border: 1px solid #dfe5e9; border-radius: 7px; padding: 10px 15px; color: #415365; }
.table-wrapper { overflow-x: auto; width: 100%; }
table { border-collapse: collapse; width: 100%; font-size: 12px; text-align: left; }
th { background: #f5f7f8; color: #536576; font-size: 11px; font-weight: 700; white-space: nowrap; }
th, td { border-bottom: 1px solid #edf0f2; padding: 13px 12px; }
td { color: #465665; }
tr:hover td { background: #fafcfc; }
.delete-button { border: 0; background: #fff0f0; color: #a63737; padding: 7px 10px; border-radius: 5px; font-size: 11px; }
.empty { text-align: center; padding: 55px 15px; color: #8793a0; font-size: 13px; }
.empty h3 { color: #46596a; }
.empty-icon { font-size: 35px; }

.modal-backdrop { position: fixed; inset: 0; background: #10233399; display: flex; justify-content: center; align-items: center; padding: 20px; z-index: 10; overflow-y: auto; }
.modal { width: 100%; max-width: 650px; max-height: 90vh; overflow-y: auto; background: white; border-radius: 13px; padding: 25px; box-shadow: 0 15px 60px #0003; }
.modal-heading { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 18px; }
.modal-heading h2 { margin: 0 0 6px; font-size: 19px; }
.modal-heading p { color: #82909d; font-size: 12px; margin: 0; }
.modal-heading button { border: 0; background: #f1f3f5; border-radius: 6px; font-size: 20px; padding: 3px 10px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 15px; }
.form-field label { color: #455769; }
.form-field textarea { min-height: 75px; resize: vertical; }
.modal-actions { display: flex; justify-content: flex-end; gap: 10px; border-top: 1px solid #edf0f2; padding-top: 18px; margin-top: 20px; }

@media(max-width: 900px) {
  .sidebar { width: 205px; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .dashboard-grid { grid-template-columns: 1fr; }
}
@media(max-width: 600px) {
  .app-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
}
  .sidebar { width: 100%; padding: 12px; }
  .sidebar nav { display: grid; grid-template-columns: repeat(2, 1fr); }
  .sidebar-bottom { display: flex; justify-content: space-between; align-items: center; }
  .logout-button { width: auto; margin: 0; }
  .topbar { padding: 15px; }
  .content { padding: 14px; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 9px; }
  .stat-card { padding: 13px; }
  .stat-card strong { font-size: 23px; }
  .welcome-banner { padding: 22px; }
  .welcome-banner h1 { font-size: 19px; }
  .welcome-mark { display: none; }
  .form-grid { grid-template-columns: 1fr; }
  .panel-heading { align-items: flex-start; flex-direction: column; }
    .profile { display: none; }
}

/* =================================
   EDUNEXA PREMIUM DASHBOARD DESIGN
================================= */

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin: 24px 0;
}

.stat-card {
  width: 100%;
  min-width: 0;
  text-align: left;
  border: 1px solid #e7edf5;
  background: #ffffff;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 5px 18px rgba(24, 45, 75, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  border-color: #cbd9ec;
  box-shadow: 0 12px 28px rgba(24, 45, 75, 0.10);
}

.stat-card span {
  display: block;
  color: #718096;
  font-size: 12px;
  font-weight: 700;
}

.stat-card strong {
  display: block;
  color: #172f50;
  font-size: 30px;
  font-weight: 800;
  margin: 12px 0;
}

.stat-card small {
  display: block;
  color: #3267a7;
  font-size: 11px;
  font-weight: 700;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 20px;
  margin-bottom: 22px;
}

.panel {
  min-width: 0;
  background: #ffffff;
  border: 1px solid #e7edf5;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 5px 18px rgba(24, 45, 75, 0.045);
}

.panel h2 {
  color: #1b3555;
  font-size: 17px;
  font-weight: 800;
  margin: 0 0 9px;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.quick-link {
  min-width: 0;
  min-height: 88px;
  padding: 18px;
  text-align: left;
  background: #ffffff;
  border: 1px solid #e2eaf1;
  border-left: 4px solid #087E78;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(25, 48, 75, 0.04);
  transition: all 0.25s ease;
}
.quick-link:hover {
  background: #eef4fc;
  border-color: #c8d8ee;
}

.quick-link strong {
  display: block;
  color: #203b5e;
  font-size: 13px;
  margin-bottom: 7px;
}

.quick-link span {
  color: #718096;
  font-size: 11px;
}

.notice {
  padding: 14px 0;
  border-bottom: 1px solid #edf0f5;
}

.notice:last-child {
  border-bottom: none;
}

.notice strong {
  display: block;
  color: #183b55;
  font-size: 14px;
  font-weight: 750;
  margin-bottom: 7px;
}

.notice p {
  color: #718096;
  font-size: 12px;
  line-height: 1.6;
}

.recent-panel {
  overflow: hidden;
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
  }

  .stat-card {
    padding: 14px;
  }

  .stat-card strong {
    font-size: 23px;
  }

  .panel {
    padding: 17px;
  }

  .quick-grid {
    grid-template-columns: 1fr;
  }
}

/* =========================================
   EDUNEXA ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â PREMIUM DASHBOARD DESIGN
========================================= */

.dashboard {
  width: 100%;
  color: #172b45;
}


/* EDUNEXA PREMIUM WELCOME BANNER */

.welcome-banner {
  position: relative;
  overflow: hidden;
  padding: 42px 40px;
  min-height: 185px;
  border-radius: 20px;
  background: linear-gradient(120deg, #102B46 0%, #145B63 55%, #087E78 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 14px 35px rgba(16, 43, 70, 0.18);
}

.welcome-banner span {
  display: inline-block;
  color: #BDE9DF;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.welcome-banner h1 {
  margin: 14px 0 10px;
  color: #ffffff;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.7px;
}

.welcome-banner p {
  margin: 0;
  color: #E0F1EF;
  font-size: 14px;
  line-height: 1.8;
}

.welcome-mark {
  font-size: 58px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.22);
  letter-spacing: -3px;
}

@media (max-width: 700px) {
  .welcome-banner {
    padding: 28px 23px;
    min-height: 160px;
  }

  .welcome-banner h1 {
    font-size: 23px;
  }

  .welcome-mark {
    font-size: 38px;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin: 25px 0;
}

.stat-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 155px;
  padding: 25px;
  text-align: left;
  background: linear-gradient(145deg, #ffffff, #f7fafc);
  border: 1px solid #e5edf2;
  border-radius: 16px;
  box-shadow: 0 7px 22px rgba(25, 48, 75, 0.06);
  transition: all 0.25s ease;
}
  background: #ffffff;
  border: 1px solid #e8edf3;
  border-radius: 15px;
  box-shadow: 0 5px 18px rgba(25, 48, 75, 0.045);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  border-color: #b8d9d1;
  box-shadow: 0 12px 25px rgba(25, 48, 75, 0.09);
}

.stat-card span,
.stat-card strong,
.stat-card small {
  display: block;
}

.stat-card span {
  color: #718096;
  font-size: 12px;
  font-weight: 600;
}

.stat-card strong {
  margin: 14px 0;
  color: #153b55;
  font-size: 34px;
  font-weight: 800;
}

.stat-card small {
  color: #16816c;
  font-size: 11px;
  font-weight: 700;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 20px;
  align-items: start;
}

.panel {
  min-width: 0;
  padding: 25px;
  margin-bottom: 20px;
  background: #ffffff;
  border: 1px solid #e8edf3;
  border-radius: 16px;
  box-shadow: 0 5px 18px rgba(25, 48, 75, 0.045);
}

.panel h2 {
  margin-bottom: 10px;
  color: #183b55;
  font-size: 17px;
  font-weight: 750;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.quick-link {
  min-width: 0;
  padding: 17px;
  text-align: left;
  background: #f8fafc;
  border: 1px solid #e8edf3;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.quick-link:hover {
  background: #eef7f5;
  border-color: #b9d9cf;
  border-left-color: #087E78;
  transform: translateY(-3px);
  box-shadow: 0 9px 20px rgba(25, 48, 75, 0.08);
}

.quick-link strong {
  display: block;
  color: #183b55;
  font-size: 14px;
  font-weight: 750;
}

.quick-link span {
  display: block;
  color: #087E78;
  font-size: 11px;
  font-weight: 600;
  margin-top: 9px;
}
.notice {
  padding: 15px 0;
  border-bottom: 1px solid #edf1f5;
}

.notice:last-child {
  border-bottom: 0;
}

.notice strong {
  color: #24445b;
  font-size: 13px;
}

.notice p {
  color: #64748b;
  font-size: 13px;
  line-height: 1.8;
  margin: 0;
}

.recent-panel {
  margin-top: 4px;
}


.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e2eaf1;
  border-radius: 13px;
  background: #ffffff;
}

.table-wrapper table {
  width: 100%;
  min-width: 420px;
  border-collapse: collapse;
}

.table-wrapper th {
  padding: 17px 16px;
  background: #173F68;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.7px;
}

.table-wrapper td {
  padding: 16px;
  color: #40566b;
  font-size: 13px;
  border-top: 1px solid #edf1f5;
  background: #ffffff;
}

.table-wrapper tbody tr:hover td {
  background: #f0f7f6;
}

@media (max-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .welcome-banner {
    padding: 25px 22px;
  }

  .welcome-banner h1 {
    font-size: 21px;
  }

  .welcome-mark {
    font-size: 35px;
  }

  .stats-grid {
    gap: 12px;
  }

  .stat-card {
    padding: 17px;
  }

  .stat-card strong {
    font-size: 27px;
  }

  .panel {
    padding: 18px;
  }
}

@media (max-width: 420px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .quick-grid {
    grid-template-columns: 1fr;
  }
}
/* EDUNEXA COLOURED STATISTICS CARDS */

.stats-grid .stat-card:nth-child(1) {
  background: #173F68;
  border-color: #173F68;
  color: white;
}

.stats-grid .stat-card:nth-child(2) {
  background: #087E78;
  border-color: #087E78;
  color: white;
}

.stats-grid .stat-card:nth-child(3) {
  background: #6941A5;
  border-color: #6941A5;
  color: white;
}

.stats-grid .stat-card:nth-child(4) {
  background: #B66A17;
  border-color: #B66A17;
  color: white;
}

.stats-grid .stat-card span,
.stats-grid .stat-card strong,
.stats-grid .stat-card small {
  color: white;
}


.stats-grid .stat-card:nth-child(2) {
  background: #087E78;
  border-color: #087E78;
  color: white;
}

.stats-grid .stat-card:nth-child(3) {
  background: #6941A5;
  border-color: #6941A5;
  color: white;
}

.stats-grid .stat-card:nth-child(4) {
  background: #B66A17;
  border-color: #B66A17;
  color: white;
}

.stats-grid .stat-card span,
.stats-grid .stat-card strong,
.stats-grid .stat-card small {
  color: white;
}

.stats-grid .stat-card small {
  opacity: 0.85;
}

/* EDUNEXA PREMIUM PANEL FINISH */

.dashboard .panel {
  background: #ffffff;
  border: 1px solid #e3eaf1;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 6px 22px rgba(25, 48, 75, 0.055);
  transition: box-shadow 0.25s ease;
}

.dashboard .panel:hover {
  box-shadow: 0 10px 28px rgba(25, 48, 75, 0.09);
}

.dashboard .panel h2 {
  color: #173F68;
  font-size: 17px;
  font-weight: 750;
  margin-bottom: 10px;
}

/* EDUNEXA COLOURED QUICK ACCESS TILES */

.quick-grid .quick-link:nth-child(1) {
  background: #173F68;
  border-color: #173F68;
}

.quick-grid .quick-link:nth-child(2) {
  background: #087E78;
  border-color: #087E78;
}

.quick-grid .quick-link:nth-child(3) {
  background: #6941A5;
  border-color: #6941A5;
}

.quick-grid .quick-link:nth-child(4) {
  background: #B66A17;
  border-color: #B66A17;
}

.quick-grid .quick-link:nth-child(5) {
  background: #3949AB;
  border-color: #3949AB;
}

.quick-grid .quick-link:nth-child(6) {
  background: #26734D;
  border-color: #26734D;
}

.quick-grid .quick-link strong,
.quick-grid .quick-link span {
  color: #ffffff;
}

.quick-grid .quick-link:hover {
  filter: brightness(1.12);
  transform: translateY(-3px);
}

/* EDUNEXA PREMIUM ANNOUNCEMENTS */

.dashboard-grid > .panel:nth-child(2) {
  background: #DCEBFA !important;
  border: 1px solid #B8D0EA;
  border-top: 5px solid #173F68;
  border-radius: 16px;
  padding: 25px;
}
  border: 1px solid #D7E3F2;
  border-top: 5px solid #173F68;
  border-radius: 16px;
}

.dashboard-grid > .panel:nth-child(2) h2 {
  color: #173F68;
  font-size: 18px;
  font-weight: 800;
}

.dashboard-grid > .panel:nth-child(2) .notice {
  padding: 16px;
  margin-top: 12px;
  background: #ffffff;
  border: 1px solid #E1EAF3;
  border-left: 4px solid #087E78;
  border-radius: 10px;
}

.dashboard-grid > .panel:nth-child(2) .notice strong {
  color: #173F68;
}

.dashboard-grid > .panel:nth-child(2) .notice p {
  color: #64748B;
}
/* EDUNEXA RECENT STUDENTS PANEL */

.dashboard .recent-panel {
  background: #E2F3EF !important;
  border: 1px solid #B9DED4;
  border-top: 5px solid #087E78;
  border-radius: 16px;
  padding: 25px;
}
.dashboard .recent-panel h2 {
  color: #087E78;
  font-weight: 800;
}

/* EDUNEXA ACADEMIC SUBMENU */

/* EDUNEXA ACADEMIC SUBMENU */

.academic-submenu {
  margin: 4px 0 10px 12px;
  padding-left: 10px;
  border-left: 2px solid #087E78;
}

.academic-submenu .menu-item {
  padding: 11px 12px;
  font-size: 12px;
  border-radius: 8px;
  margin-bottom: 4px;
}

.academic-submenu .menu-item.selected {
  background: rgba(8, 126, 120, 0.25);
  border-color: rgba(143, 216, 206, 0.2);
  color: #8FD8CE;
  box-shadow: none;
}

/* =========================================================
   EDUNEXA GLOBAL DESIGN SYSTEM
========================================================= */

:root {
  --en-navy: #173f68;
  --en-teal: #087e78;
  --en-purple: #6941a5;
  --en-gold: #b66a17;
  --en-ink: #202b3c;
  --en-muted: #64748b;
  --en-border: #e3eaf1;
  --en-background: #f3f6fa;
  --en-radius: 18px;
  --en-shadow: 0 8px 28px rgba(22,45,72,.07);
}

html {
  min-width: 320px;
  scroll-behavior: smooth;
}

body {
  background: var(--en-background);
  color: var(--en-ink);
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  line-height: 1.5;
}

button, input, select, textarea {
  font: inherit;
}

button {
  cursor: pointer;
  transition: background .18s ease, border-color .18s ease,
    box-shadow .18s ease, transform .18s ease;
}

.app-layout {
  min-height: 100vh;
  width: 100%;
}

.main-area {
  flex: 1;
  min-width: 0;
}

.content {
  width: 100%;
  max-width: 1680px;
  margin: 0 auto;
  padding: clamp(20px, 3vw, 42px);
}

.topbar {
  min-width: 0;
  padding: 18px clamp(20px, 3vw, 38px);
  gap: 16px;
}

.panel {
  min-width: 0;
  padding: clamp(20px, 2.2vw, 30px);
  margin-bottom: 24px;
  border: 1px solid var(--en-border);
  border-radius: var(--en-radius);
  background: #fff;
  box-shadow: var(--en-shadow);
}

.panel-heading {
  gap: 16px;
  margin-bottom: 22px;
}

.panel-heading h2,
.panel-heading h3 {
  color: var(--en-navy);
  letter-spacing: -.025em;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 205px), 1fr));
  gap: 18px;
  margin-bottom: 24px;
}

.stat-card {
  min-width: 0;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid var(--en-border);
  box-shadow: 0 5px 18px rgba(22,45,72,.045);
}

.table-wrapper {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  border: 1px solid var(--en-border);
  border-radius: 14px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 15px 16px;
  vertical-align: middle;
}

input, select, textarea {
  max-width: 100%;
  border-radius: 10px;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--en-teal);
  box-shadow: 0 0 0 3px rgba(8,126,120,.12);
}

button:focus-visible {
  outline: 3px solid rgba(8,126,120,.28);
  outline-offset: 2px;
}

.primary, .secondary {
  border-radius: 10px;
  font-weight: 650;
}

/* Boarding workspace */

.boarding-tabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 8px 0 26px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--en-border);
}

.boarding-tab {
  padding: 11px 18px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--en-muted);
  font-weight: 650;
}

.boarding-tab:hover {
  background: #eaf3f4;
  color: var(--en-teal);
}

.boarding-tab.active {
  color: #fff;
  background: var(--en-navy);
  border-color: var(--en-navy);
  box-shadow: 0 4px 12px rgba(23,63,104,.16);
}

.boarding-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
  gap: 18px;
  margin: 20px 0 28px;
}

.boarding-stat {
  min-width: 0;
  min-height: 125px;
  padding: 22px;
  border: 1px solid var(--en-border);
  border-top: 4px solid var(--en-teal);
  border-radius: 15px;
  background: #fff;
  box-shadow: var(--en-shadow);
}

.boarding-stat:nth-child(2) {
  border-top-color: var(--en-purple);
}

.boarding-stat:nth-child(3) {
  border-top-color: var(--en-gold);
}

.boarding-stat:nth-child(4) {
  border-top-color: var(--en-navy);
}

.boarding-section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 24px 0 18px;
}

.boarding-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  width: 100%;
  max-width: 900px;
  padding: clamp(18px, 2.5vw, 28px);
  border: 1px solid var(--en-border);
  border-radius: 16px;
  background: #fff;
  box-shadow: var(--en-shadow);
}

.boarding-form label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  color: var(--en-ink);
  font-weight: 600;
}

.boarding-form input,
.boarding-form select,
.boarding-form textarea {
  width: 100%;
  min-height: 44px;
  padding: 11px 13px;
  border: 1px solid #d6e0e9;
  background: #fff;
}

.boarding-form button {
  justify-self: start;
}

.boarding-message {
  padding: 13px 16px;
  margin: 14px 0;
  border: 1px solid #b8e1d3;
  border-radius: 11px;
  background: #eaf7f1;
  color: #176347;
}

.boarding-hint {
  padding: 14px 16px;
  border-left: 4px solid var(--en-teal);
  border-radius: 8px;
  background: #edf6f6;
  color: #40566b;
}

/* Responsive layout */

@media (max-width: 900px) {
  .content {
    padding: 20px;
  }

  .topbar {
    padding: 16px 20px;
  }

  .boarding-form {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .content {
    padding: 14px;
  }

  .panel {
    padding: 17px;
    border-radius: 14px;
  }

  .topbar {
    padding: 14px;
    flex-wrap: wrap;
  }

  .boarding-tabs {
    gap: 6px;
  }

  .boarding-tab {
    padding: 9px 12px;
    font-size: 13px;
  }

  .boarding-stat {
    min-height: 105px;
    padding: 17px;
  }

  th, td {
    padding: 12px;
  }
}
`;

export default App;