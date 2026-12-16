import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FiX } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";
import "../../css/new_test.css";

function NewTest() {
  const [selectedType, setSelectedType] = useState(null);
  const [assignedTester, setAssignedTester] = useState("");
  const [selectedProject, setSelectedProject] = useState("");

  const navigate = useNavigate();

  const testerList = ["Sarah Jones", "Michael Smith", "Aruna Singh", "David Nkosi"];

  const projectList = ["TMS Portal", "E-commerce Website", "Mobile Banking App", "HR System"];

  const handleCreateTest = () => {
    toast.success(
      `Requirement created successfully \nNotification sent to ${assignedTester}`
    );
  };

  return (
    <div className="req-modal-wrapper">
      <ToastContainer position="top-right" autoClose={4000} />

      <div className="req-modal">
        <h1 className="req-create-header">Create Requirement</h1>
        <button
          className="req-close-btn"
          onClick={() => navigate("/project_assignment")}
        >
            <FiX />
        </button>

        <div className="req-form-group">
          <label>Project:</label>
          <select
            className="req-dropdown"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option value="">Select a project</option>
            {projectList.map((project, index) => (
              <option key={index} value={project}>
                {project}
              </option>
            ))}
          </select>
        </div>

        <div className="req-form-group">
          <label>New Requirement :</label>
          <input type="text" className="req-input" />
        </div>

        <div className="req-form-group">
          <label>Select Requirement Type:</label>

          <div className="req-type-options">
            {["Automated", "Scripted", "Exploratory"].map((type) => (
              <button
                key={type}
                className={`req-type-btn ${
                  selectedType === type ? "active" : ""
                }`}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {selectedType && (
          <div className="req-form-group">
            <label>Assign:</label>

            <select
              className="req-dropdown"
              value={assignedTester}
              onChange={(e) => setAssignedTester(e.target.value)}
            >
              <option value="">Select a tester</option>
              {testerList.map((tester, index) => (
                <option key={index} value={tester}>
                  {tester}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="req-form-group">
          <label>Requirement Descriptions:</label>
          <textarea className="req-textarea"></textarea>
        </div>

        <div className="req-submit-wrapper">
          <button className="req-submit-btn" onClick={handleCreateTest}>
            Create Requirement
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewTest;
