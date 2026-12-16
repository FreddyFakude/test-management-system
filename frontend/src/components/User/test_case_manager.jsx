import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../css/test_cases.css";

/* Always return a NEW object */
const getEmptyForm = () => ({
  testCaseId: "",
  title: "",
  requirementId: "",
  requirementTitle: "",
  priority: "Medium",
  status: "Draft",
  type: "Functional",
  stepsList: [{ step: "", expectedResult: "" }],
});

function TestCasesManager({ requirements = [] }) {
  const [testCases, setTestCases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [tcToDelete, setTcToDelete] = useState(null);

  const [form, setForm] = useState(getEmptyForm());

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterRequirement, setFilterRequirement] = useState("");

  const PRIORITIES = ["Low", "Medium", "High"];
  const STATUSES = ["Draft", "Approved", "Blocked"];
  const TYPES = ["Functional", "Regression", "Positive", "Negative"];

  /* ---------------- MODAL CONTROLS ---------------- */

  const openCreateModal = () => {
    setEditingId(null);
    setForm(getEmptyForm());
    setShowModal(true);
  };

  const openEditModal = (tc) => {
    setEditingId(tc.id);
    setForm({
      ...getEmptyForm(),
      ...tc,
    });
    setShowModal(true);
  };

  /* ---------------- FORM HANDLERS ---------------- */

  const handleAddStep = () => {
    setForm((prev) => ({
      ...prev,
      stepsList: [...prev.stepsList, { step: "", expectedResult: "" }],
    }));
  };

  const handleStepChange = (index, field, value) => {
    setForm((prev) => {
      const steps = [...prev.stepsList];
      steps[index] = { ...steps[index], [field]: value };
      return { ...prev, stepsList: steps };
    });
  };

  const handleCreateOrUpdate = (e) => {
    e.preventDefault();

    if (!form.title || !form.requirementId) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (form.stepsList.some((s) => !s.step || !s.expectedResult)) {
      toast.error("Please complete all test steps");
      return;
    }

    if (editingId) {
      setTestCases((prev) =>
        prev.map((tc) => (tc.id === editingId ? { ...tc, ...form } : tc))
      );
      toast.success("Test case updated");
    } else {
      setTestCases((prev) => [
        {
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          ...form,
        },
        ...prev,
      ]);
      toast.success("Test case created");
    }

    setShowModal(false);
  };

  const confirmDelete = () => {
    setTestCases((prev) => prev.filter((t) => t.id !== tcToDelete.id));
    setShowDeleteModal(false);
    toast.warn("Test case deleted");
  };

  /* ---------------- FILTERING ---------------- */

  const filteredTestCases = useMemo(() => {
    let data = [...testCases];

    if (search) {
      const s = search.toLowerCase();
      data = data.filter(
        (t) =>
          t.title.toLowerCase().includes(s) ||
          t.testCaseId.toLowerCase().includes(s)
      );
    }

    if (filterPriority)
      data = data.filter((t) => t.priority === filterPriority);
    if (filterStatus) data = data.filter((t) => t.status === filterStatus);
    if (filterRequirement)
      data = data.filter((t) => t.requirementId === filterRequirement);

    data.sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "priority")
        return PRIORITIES.indexOf(b.priority) - PRIORITIES.indexOf(a.priority);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return data;
  }, [
    testCases,
    search,
    sortBy,
    filterPriority,
    filterStatus,
    filterRequirement,
  ]);

  /* ---------------- RENDER ---------------- */

  return (
    <div className="tc-wrapper">
      <div className="tc-header">
        <h2>Test Cases</h2>
        <button className="tc-add-btn" onClick={openCreateModal}>
          + New Test Case
        </button>
      </div>

      <table className="tc-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Requirement</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Steps</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTestCases.length === 0 ? (
            <tr>
              <td colSpan="7" className="tc-empty">
                No test cases found
              </td>
            </tr>
          ) : (
            filteredTestCases.map((t) => (
              <tr key={t.id}>
                <td>{t.testCaseId || "—"}</td>
                <td>{t.title}</td>
                <td>{t.requirementTitle}</td>
                <td>{t.priority}</td>
                <td>{t.status}</td>
                <td>{t.stepsList.length}</td>
                <td className="tc-actions">
                  <button
                    className="tc-edit-btn"
                    onClick={() => openEditModal(t)}
                  >
                    Edit
                  </button>
                  <button
                    className="tc-delete-btn"
                    onClick={() => {
                      setTcToDelete(t);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ================= MODAL ================= */}

      {showModal && (
        <div className="req-modal-wrapper">
          <div className="req-modal">
            <button
              className="req-close-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2 className="req-create-header">
              {editingId ? "Edit Test Case" : "Create Test Case"}
            </h2>

            {/* Linked Requirement */}
            <div className="req-form-group">
              <label>Linked Requirement *</label>
              <select
                className="req-input"
                value={form.requirementId}
                onChange={(e) => {
                  const req = requirements.find(
                    (r) => String(r.id) === e.target.value
                  );
                  setForm((prev) => ({
                    ...prev,
                    requirementId: e.target.value,
                    requirementTitle: req?.title || "",
                  }));
                }}
              >
                <option value="">Select requirement</option>
                {requirements.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div className="req-form-group">
              <label>Title *</label>
              <input
                className="req-input"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
              />
            </div>

            {/* Priority / Status / Type */}
            <div className="tc-form-row">
              <div className="req-form-group">
                <label>Priority</label>
                <select
                  className="req-input"
                  value={form.priority}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      priority: e.target.value,
                    }))
                  }
                >
                  {PRIORITIES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="req-form-group">
                <label>Status</label>
                <select
                  className="req-input"
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value,
                    }))
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="req-form-group">
                <label>Type</label>
                <select
                  className="req-input"
                  value={form.type}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      type: e.target.value,
                    }))
                  }
                >
                  {TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <h3>Test Steps & Expected Results</h3>

            {form.stepsList.map((s, i) => (
              <div key={i} className="tc-step-item">
                <textarea
                  className="req-textarea"
                  placeholder="Test Step"
                  value={s.step}
                  onChange={(e) => handleStepChange(i, "step", e.target.value)}
                />

                <textarea
                  className="req-textarea"
                  placeholder="Expected Result"
                  value={s.expectedResult}
                  onChange={(e) =>
                    handleStepChange(i, "expectedResult", e.target.value)
                  }
                />
                {form.stepsList.length > 1 && (
                  <button
                    type="button"
                    className="tc-delete-step-btn"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        stepsList: prev.stepsList.filter((_, idx) => idx !== i),
                      }))
                    }
                  >
                    ×
                  </button>
                )}
              </div>
            ))}

            <div className="tc-add-step-wrapper">
              <button
                type="button"
                className="tc-add-step-btn"
                onClick={handleAddStep}
              >
                + Add Step
              </button>
            </div>

            <div className="req-submit-wrapper">
              <button
                className="req-type-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button className="req-submit-btn" onClick={handleCreateOrUpdate}>
                {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE MODAL ================= */}

      {showDeleteModal && (
        <div className="req-modal-wrapper">
          <div className="req-modal">
            <h2 className="req-create-header">Delete Test Case</h2>
            <p>
              Delete <b>{tcToDelete?.title}</b>?
            </p>
            <div className="req-submit-wrapper">
              <button
                className="req-type-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button className="req-submit-btn" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestCasesManager;
