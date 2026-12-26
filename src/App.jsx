
import React from "react";
import { useEffect, useMemo, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "./components/Toast";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Settings from "./pages/Settings";
import JobForm from "./components/JobForm";
import ConfirmDialog from "./components/ConfirmDialog";
import { loadApplications, saveApplications, createId } from "./utils/storage";
import { sampleApplications } from "./data";
import "./App.css";

export default function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = loadApplications();
    return saved === null ? sampleApplications : saved;
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("applytrack_theme") === "dark");
  const location = useLocation();
  const title = location.pathname === "/applications" ? "My Applications" : location.pathname === "/settings" ? "Settings" : "Dashboard";

  useEffect(() => saveApplications(jobs), [jobs]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("applytrack_theme", dark ? "dark" : "light");
  }, [dark]);

  function addJob() { setEditing(null); setFormOpen(true); }
  function editJob(job) { setEditing(job); setFormOpen(true); }
  function saveJob(values) {
    if (editing) {
      setJobs(current => current.map(job => job.id === editing.id ? { ...values, id: editing.id } : job));
      toast("Application updated successfully.");
    } else {
      setJobs(current => [{ ...values, id: createId() }, ...current]);
      toast("Application added successfully.");
    }
    setFormOpen(false); setEditing(null);
  }
  function deleteJob() {
    setJobs(current => current.filter(job => job.id !== deleting.id));
    toast("Application deleted.");
    setDeleting(null);
  }
  function clearAll() {
    if (window.confirm("Delete all saved applications? This cannot be undone.")) {
      setJobs([]);
      toast("All application data cleared.");
    }
  }

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
      <main className="main-area">
        <Navbar title={title} onMenu={() => setSidebarOpen(true)}/>
        <Routes>
          <Route path="/" element={<Dashboard jobs={jobs} onAdd={addJob} onEdit={editJob} onDelete={setDeleting}/>}/>
          <Route path="/applications" element={<Applications jobs={jobs} onAdd={addJob} onEdit={editJob} onDelete={setDeleting}/>}/>
          <Route path="/settings" element={<Settings dark={dark} setDark={setDark} onClear={clearAll}/>}/>
          <Route path="*" element={<Dashboard jobs={jobs} onAdd={addJob} onEdit={editJob} onDelete={setDeleting}/>}/>
        </Routes>
      </main>
      {formOpen && <JobForm initialJob={editing} onSave={saveJob} onClose={() => {setFormOpen(false);setEditing(null);}}/>}
      {deleting && <ConfirmDialog job={deleting} onConfirm={deleteJob} onCancel={() => setDeleting(null)}/>}
      <ToastContainer/>
    </div>
  );
}
