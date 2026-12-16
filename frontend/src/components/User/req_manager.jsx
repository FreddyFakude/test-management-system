import React, { useState, useRef, useMemo } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../css/req_man.css";

function RequirementsManager({ requirements, setRequirements }) {
  // const [requirements, setRequirements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [reqToDelete, setReqToDelete] = useState(null);

  const [attachments, setAttachments] = useState([]);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const videoRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    type: "",
    category: "",
  });

  const PRIORITIES = ["Low", "Medium", "High"];
  const TYPES = ["Functional", "Non-functional", "UI", "Performance"];
  const CATEGORIES = ["Login", "Dashboard", "Reports", "Integration"];

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      priority: "Medium",
      type: "",
      category: "",
    });
    setAttachments([]);
    setShowModal(true);
  };

  const handleCreateOrUpdate = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (editingId) {
      setRequirements((prev) =>
        prev.map((r) =>
          r.id === editingId ? { ...r, ...form, attachments } : r
        )
      );
      toast.success("Requirement updated");
    } else {
      setRequirements((prev) => [
        {
          id: Date.now().toString(),
          ...form,
          attachments,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      toast.success("Requirement created");
    }

    setShowModal(false);
  };

  const confirmDeleteRequirement = () => {
    setRequirements((prev) => prev.filter((r) => r.id !== reqToDelete.id));
    setShowDeleteModal(false);
    setReqToDelete(null);
    toast.warn("Requirement deleted");
  };

  const handleTakeScreenshot = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });

      const track = stream.getVideoTracks()[0];
      const video = document.createElement("video");
      videoRef.current = video;
      video.srcObject = new MediaStream([track]);
      video.play();

      await new Promise((res) => setTimeout(res, 200));

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);

      setAttachments((prev) => [
        ...prev,
        {
          name: `Screenshot-${prev.length + 1}.png`,
          type: "image/png",
          size: null,
          url: canvas.toDataURL("image/png"),
          isScreenshot: true,
        },
      ]);

      track.stop();
      toast.success("Screenshot added");
    } catch {
      toast.error("Screenshot cancelled");
    }
  };

  const handleFileAttachmentUpload = (e) => {
    const files = Array.from(e.target.files || []);

    const readers = files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              name: file.name,
              type: file.type,
              size: file.size,
              url: reader.result,
            });
          reader.readAsDataURL(file);
        })
    );

    Promise.all(readers).then((uploaded) => {
      setAttachments((prev) => [...prev, ...uploaded]);
      toast.success("Files attached");
    });

    e.target.value = null;
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const filteredRequirements = useMemo(() => {
    let data = [...requirements];

    if (search) {
      data = data.filter(
        (r) =>
          r.title.toLowerCase().includes(search.toLowerCase()) ||
          r.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterPriority)
      data = data.filter((r) => r.priority === filterPriority);
    if (filterType) data = data.filter((r) => r.type === filterType);
    if (filterCategory)
      data = data.filter((r) => r.category === filterCategory);

    if (sortBy === "title") data.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === "priority")
      data.sort(
        (a, b) =>
          PRIORITIES.indexOf(b.priority) - PRIORITIES.indexOf(a.priority)
      );
    if (sortBy === "date")
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return data;
  }, [
    requirements,
    search,
    sortBy,
    filterPriority,
    filterType,
    filterCategory,
  ]);

  return (
    <div className="req-wrapper">
      <div className="req-header">
        <h2>Requirements</h2>
        <button className="req-add-btn" onClick={openCreateModal}>
          + New Requirement
        </button>
      </div>

      <div className="req-controls">
        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="title">Sort by Title</option>
          <option value="priority">Sort by Priority</option>
        </select>
        <select onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="">All Priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <select onChange={(e) => setFilterType(e.target.value)}>
          <option value="">All Types</option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <table className="req-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Type</th>
            <th>Category</th>
            <th>Attachments</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredRequirements.length === 0 && (
            <tr>
              <td colSpan="7" className="req-empty">
                No requirements found
              </td>
            </tr>
          )}

          {filteredRequirements.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{r.priority}</td>
              <td>{r.type || "-"}</td>
              <td>{r.category || "-"}</td>
              <td>{r.attachments?.length || 0}</td>
              <td>{new Date(r.createdAt).toLocaleString()}</td>
              <td className="req-actions">
                <button
                  className="req-edit-btn"
                  onClick={() => {
                    setEditingId(r.id);
                    setForm(r);
                    setAttachments(r.attachments || []);
                    setShowModal(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="req-delete-btn"
                  onClick={() => {
                    setReqToDelete(r);
                    setShowDeleteModal(true);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="req-modal-overlay">
          <div className="req-modal">
            <h3>{editingId ? "Edit Requirement" : "Create Requirement"}</h3>

            <form onSubmit={handleCreateOrUpdate}>
              <label>
                Title
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </label>

              <label>
                Description
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>

              <label>
                Priority
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                >
                  {PRIORITIES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>

              <label>
                Type
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="">Select type</option>
                  {TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>

              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>

              <h4>Attachments</h4>

              <div className="req-attachment-actions">
                <button type="button" onClick={handleTakeScreenshot}>
                  Screenshot
                </button>

                <label className="req-upload-label">
                  Attach Files
                  <input
                    type="file"
                    multiple
                    onChange={handleFileAttachmentUpload}
                  />
                </label>
              </div>

              <div className="req-attachment-list">
                {attachments.map((f, i) => (
                  <div key={i} className="req-attachment-item">
                    {f.type?.startsWith("image") && (
                      <img src={f.url} alt={f.name} />
                    )}
                    <span>{f.name}</span>
                    <button type="button" onClick={() => removeAttachment(i)}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="req-modal-actions">
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit">{editingId ? "Update" : "Create"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="req-modal-overlay">
          <div className="req-modal">
            <h3>Delete Requirement</h3>
            <p>
              Delete <b>{reqToDelete?.title}</b>?
            </p>
            <div className="req-modal-actions">
              <button onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button
                className="req-btn-danger"
                onClick={confirmDeleteRequirement}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RequirementsManager;
