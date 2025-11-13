import React, { useState,useEffect } from "react";
import ReusableHeaderComponent from "./ReusableHeaderComponent";
import { getFromEndpoint, postToEndpoint, PROJECT_API } from "../utils/apiHelpers";
import { showSuccess, showError } from "../utils/toastUtils";
import { Link } from 'react-router-dom';
import "../utils/spinner.css";
import { useNavigate, useOutletContext } from "react-router-dom";


const ProjectDetailComponent = () => {

  const navigate = useNavigate();
  const { setNavbarMode, setCurrentProjectId, setIsLoggedIn, currentProjectId } = useOutletContext();
  
  const [spinnerLoading, setSpinnerLoading] = useState(false);

  const [projectForm, setProjectForm] = useState({
    projectid: "",
    projectname: "",
    description: "",
    authorized_users: [],
    checkedOut: [],
  });

  const resetForm = () => {
    setProjectForm({projectid: "",projectname: "",description: "",authorized_users: [], checkedOut:[]});
  };

  const [projectDataLoaded, setProjectDataLoaded] = useState(false);
  const [newUserId, setNewUserId] = useState(""); // For associating user

    useEffect(() => {
        setIsLoggedIn(true);
    }, [setIsLoggedIn]);

    useEffect(() => {
        if (currentProjectId) {
        setProjectForm((prev) => ({ ...prev, projectid: currentProjectId }));
        }
    }, [currentProjectId]);

  // Fetch project details
  const getProjectDetails = async (event) => {
    event.preventDefault();
    try {
      setSpinnerLoading(true);
      setProjectDataLoaded(false);

      const { ok, data } = await getFromEndpoint(PROJECT_API,"project/projectstatus", {
        projectid: projectForm.projectid,
      });

      if (ok) {
        setProjectForm({
          ...data.response,
          authorized_users: data.response.authorized_users || [],
          checkedOut: data.response.checkedOut || [],
        });
        
        setCurrentProjectId(projectForm.projectid);

        setProjectDataLoaded(true);
        showSuccess(`Success: ${data.message}`);
      } else {
        showError(`Error: ${data.message}`);
      }
    } catch (error) {
      showError(`Error: ${error.message}`);
    } finally {
      setSpinnerLoading(false);
    }
  };

  // Associate a new user to the project
  const handleAssociateUser = async () => {
    if (!newUserId) {
      showError("Please enter a user ID");
      return;
    }
    try {
      const { ok, data } = await postToEndpoint(PROJECT_API, "project/associateuser", {
        projectid: projectForm.projectid,
        userid: newUserId,
      });

      if (ok) {
        // Append the new user locally so UI updates immediately
        setProjectForm((prev) => ({
          ...prev,
          authorized_users: [...prev.authorized_users, newUserId],
        }));
        showSuccess(`User ${newUserId} associated successfully`);
        setNewUserId("");
      } else {
        showError(`Error: ${data.message}`);
      }
    } catch (error) {
      showError(`Error: ${error.message}`);
    }
  };

  return (
    <div>
      <div style={{textAlign: 'center'}}>
      <ReusableHeaderComponent
        title="Welcome to Project Overview Page"
        message="View all project details here."
      />
    </div>
      <div style={{ width: "80vw", maxWidth: "700px", margin: "2.5rem auto" }}>
        {spinnerLoading && (
          <div className="spinner-overlay">
            <div className="spinner" />
            <p>Loading data...</p>
          </div>
        )}

        {/* Project ID Form */}
        <form onSubmit={getProjectDetails} style={{ marginTop: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <label style={{ width: "5rem" }}>Project ID:</label>
            <input
              type="text"
              name="projectid"
              value={projectForm.projectid}
              onChange={(e) =>
                setProjectForm((prev) => ({ ...prev, projectid: e.target.value }))
              }
              required
            />
            <button style={{ marginLeft: "2rem" }} type="submit">
              Check Project
            </button>
          </div>
          <p style={{ marginTop: "20px" }}>
            Create new project? <Link to="/createproject">click here</Link>
          </p>
        </form>

        {/* Project Details Table */}
        {projectDataLoaded && (
          <div style={{ marginTop: "2rem" }}>
            <table
              style={{
                width: "100%",
                fontSize: "15px",
                textAlign: "left",
                borderCollapse: "collapse",
                border: "1px solid black",
                marginBottom: "2rem",
              }}
            >
              <tbody>
                <tr>
                  <th style={{ padding: "8px", border: "1px solid black" }}>Project ID</th>
                  <td style={{ padding: "8px", border: "1px solid black" }}>{projectForm.projectid}</td>
                </tr>
                <tr>
                  <th style={{ padding: "8px", border: "1px solid black" }}>Project Name</th>
                  <td style={{ padding: "8px", border: "1px solid black" }}>{projectForm.projectname}</td>
                </tr>
                <tr>
                  <th style={{ padding: "8px", border: "1px solid black" }}>Description</th>
                  <td style={{ padding: "8px", border: "1px solid black" }}>{projectForm.description}</td>
                </tr>
                <tr>
                  <th style={{ padding: "8px", border: "1px solid black" }}>Authorized Users</th>
                  <td style={{ padding: "8px", border: "1px solid black" }}>
                    {projectForm.authorized_users.length > 0
                      ? projectForm.authorized_users.join(", ")
                      : <em>No users authorized</em>}
                  </td>
                </tr>
                <tr>
                  <th style={{ padding: "8px", border: "1px solid black" }}>Checked-Out Hardware</th>
                  <td style={{ padding: "8px", border: "1px solid black" }}>
                    {projectForm.checkedOut.length > 0
                      ? projectForm.checkedOut.map((qty, i) => `Hwd Set ${i + 1}: ${qty}`).join(", ")
                      : <em>No hardware checked out</em>}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Associate User Section */}
            <div style={{ marginTop: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
              <h6>Associate User</h6>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <input
                  type="text"
                  placeholder="Enter User ID"
                  value={newUserId}
                  onChange={(e) => setNewUserId(e.target.value)}
                />
                <button type="button" onClick={handleAssociateUser}>
                  Associate
                </button>
              </div>
            </div>

            <button
                type="button"
                style={{ marginTop: "1.5rem" }}
                onClick={() => {
                    resetForm();   
                    setNavbarMode("resource"); // switch navbar to resource mode
                    navigate("/resource");      // navigate to resource management page
                }}
            >
                Go to Resource Management
            </button>

          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailComponent;
