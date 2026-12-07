import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import { EXPO_OUT, fadeInUp } from "../utils/animations";

const TABS = [
  { id: "staff", label: "Staff Card & Rope" },
  { id: "profile", label: "Profile & Bio" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience & Stats" },
  { id: "skills", label: "Tech Stack" },
  { id: "json", label: "JSON Database" },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#010104]/85 px-3.5 py-2.5 text-sm text-white placeholder-[#64748b] outline-none transition-colors focus:border-[#f97316]";
const labelClass = "mb-1.5 block font-mono text-xs text-[#cbd5e1]";

export default function AdminPortal({ onExitAdmin }) {
  const {
    data,
    jsonString,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
    createItem,
    updateItem,
    deleteItem,
    updateSection,
    replaceAllData,
    resetDatabase,
    downloadUpdatedJson,
    saveToProjectJson,
  } = usePortfolioData();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("staff");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2600);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const ok = loginAdmin(username, password);
    if (!ok) {
      setLoginError("Invalid admin username or password.");
      return;
    }
    setLoginError("");
    setPassword("");
  };

  const handleSaveProjectData = async () => {
    const result = await saveToProjectJson();
    if (result.mode === "project-file") {
      showNotice("Saved to localStorage & src/data/portfolio.json.");
    } else {
      showNotice("Saved to localStorage (use Download JSON before deploying).");
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleImportJsonFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        replaceAllData(parsed);
        showNotice("Imported JSON into portfolio_db.");
      } catch {
        showNotice("Invalid JSON file selected.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md rounded-2xl border border-[#f973164d] bg-[#06070d]/95 p-7 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f973164d] bg-[#ea580c1f] px-3 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#fed7aa]">
              <Lock className="h-3.5 w-3.5 text-[#f97316]" />
              Admin Portal
            </span>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94a3b8] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </button>
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold text-white">Admin Login</h1>
          <p className="mt-1.5 text-sm text-[#94a3b8]">
            Sign in to perform CRUD updates on your local JSON portfolio database.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-user" className={labelClass}>
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className={labelClass}>
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
            </div>

            {loginError && (
              <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 font-mono text-xs text-red-300">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[14px] bg-[#ea580c] py-3 text-sm font-semibold text-white shadow-[0_0_24px_#ea580c66] transition-colors hover:bg-[#f97316]"
            >
              Sign In to CMS
            </button>
          </form>

          <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[0.7rem] text-[#94a3b8]">
            Configured via <code className="text-[#fb923c]">VITE_ADMIN_USERNAME</code> &amp;{" "}
            <code className="text-[#fb923c]">VITE_ADMIN_PASSWORD</code> (default:{" "}
            <code className="text-[#fed7aa]">admin</code> /{" "}
            <code className="text-[#fed7aa]">tp@2026</code>).
          </p>
        </motion.div>
      </div>
    );
  }

  const { staffCard, profile, projects, workExperience, education, stats, techStackGroups } = data;

  const updateStaffField = (field, value) => {
    updateSection("staffCard", (prev) => ({ ...prev, [field]: value }));
  };

  const updateProfileField = (field, value) => {
    updateSection("profile", (prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="relative z-10 min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EXPO_OUT }}
        className="mx-auto max-w-6xl"
      >
        {/* Top Admin Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#06070d]/90 p-5 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#f9731666] bg-[#ea580c24] text-[#fb923c]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#fb923c]">
                Local JSON DB · Auto-Synced to portfolio_db
              </p>
              <h1 className="font-display text-xl font-bold text-white">
                {profile.name} — Portfolio CRUD Manager
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {notice && (
              <span className="rounded-lg border border-[#4ade804d] bg-[#4ade801a] px-3 py-1.5 font-mono text-xs text-[#4ade80]">
                {notice}
              </span>
            )}
            <button
              type="button"
              onClick={handleSaveProjectData}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#ea580c] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_#ea580c66] transition-colors hover:bg-[#f97316]"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Project Data</span>
            </button>
            <button
              type="button"
              onClick={downloadUpdatedJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#f973164d] bg-[#ea580c1f] px-3.5 py-2 text-xs font-semibold text-[#fed7aa] transition-colors hover:border-[#f97316] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download JSON</span>
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#f97316]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Portfolio</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#cbd5e1] transition-colors hover:border-red-500/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#06070d]/85 p-2 backdrop-blur-md">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === t.id
                  ? "bg-[#ea580c] text-white shadow-[0_0_18px_#ea580c66]"
                  : "text-[#94a3b8] hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Forms */}
        <div className="mt-6 rounded-2xl border border-white/15 bg-[#06070d]/90 p-6 backdrop-blur-xl">
          {/* 1. STAFF CARD & ROPE */}
          {activeTab === "staff" && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold text-white">
                Staff Card &amp; Rope Settings
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className={labelClass}>Rope Company Name</label>
                  <input
                    type="text"
                    value={staffCard.ropeCompany || ""}
                    onChange={(e) => updateStaffField("ropeCompany", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rope Role Label</label>
                  <input
                    type="text"
                    value={staffCard.ropeRole || ""}
                    onChange={(e) => updateStaffField("ropeRole", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Organization Header</label>
                  <input
                    type="text"
                    value={staffCard.organization || ""}
                    onChange={(e) => updateStaffField("organization", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Badge Type Subtitle</label>
                  <input
                    type="text"
                    value={staffCard.badgeLabel || ""}
                    onChange={(e) => updateStaffField("badgeLabel", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Staff ID</label>
                  <input
                    type="text"
                    value={staffCard.staffId || ""}
                    onChange={(e) => updateStaffField("staffId", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Availability Status</label>
                  <input
                    type="text"
                    value={staffCard.status || ""}
                    onChange={(e) => updateStaffField("status", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Staff Full Name</label>
                  <input
                    type="text"
                    value={staffCard.name || ""}
                    onChange={(e) => updateStaffField("name", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Job Role</label>
                  <input
                    type="text"
                    value={staffCard.role || ""}
                    onChange={(e) => updateStaffField("role", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Department</label>
                  <input
                    type="text"
                    value={staffCard.department || ""}
                    onChange={(e) => updateStaffField("department", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="font-mono text-xs text-[#cbd5e1]">Photo URL / Path</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => updateStaffField("photo", "/images/yan-pich-cutout.png")}
                        className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[0.65rem] text-[#fed7aa] hover:border-[#f97316]"
                      >
                        Cutout PNG
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStaffField("photo", "/images/yan-pich.jpg")}
                        className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[0.65rem] text-[#fed7aa] hover:border-[#f97316]"
                      >
                        Clean BG
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStaffField("photo", "/images/yan-pich-blue.jpg")}
                        className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[0.65rem] text-[#fed7aa] hover:border-[#f97316]"
                      >
                        Blue BG
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={staffCard.photo || ""}
                    onChange={(e) => updateStaffField("photo", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Card Highlights (comma-separated)</label>
                  <input
                    type="text"
                    value={(staffCard.highlights || []).join(", ")}
                    onChange={(e) =>
                      updateStaffField(
                        "highlights",
                        e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean)
                      )
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Back-Face Notes (one per line)</label>
                <textarea
                  rows={3}
                  value={(staffCard.backNotes || []).join("\n")}
                  onChange={(e) =>
                    updateStaffField(
                      "backNotes",
                      e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* 2. PROFILE & BIO */}
          {activeTab === "profile" && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold text-white">Profile &amp; Contact</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    value={profile.name || ""}
                    onChange={(e) => updateProfileField("name", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Headline Role</label>
                  <input
                    type="text"
                    value={profile.role || ""}
                    onChange={(e) => updateProfileField("role", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    type="text"
                    value={profile.location || ""}
                    onChange={(e) => updateProfileField("location", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    value={profile.email || ""}
                    onChange={(e) => updateProfileField("email", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input
                    type="text"
                    value={profile.phone || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSection("profile", (prev) => ({
                        ...prev,
                        phone: val,
                        phoneHref: `tel:${val.replace(/\s+/g, "")}`,
                      }));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>GitHub URL</label>
                  <input
                    type="url"
                    value={profile.github || ""}
                    onChange={(e) => updateProfileField("github", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Hero Bio</label>
                <textarea
                  rows={3}
                  value={profile.bio || ""}
                  onChange={(e) => updateProfileField("bio", e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Typewriter Roles (one per line)</label>
                <textarea
                  rows={4}
                  value={(profile.typewriterRoles || []).join("\n")}
                  onChange={(e) =>
                    updateProfileField(
                      "typewriterRoles",
                      e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* 3. PROJECTS CRUD */}
          {activeTab === "projects" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Projects ({projects.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    createItem("projects", {
                      title: "New Project",
                      role: "Full-Stack Developer",
                      duration: "1 Month",
                      category: "Full-Stack",
                      status: "Completed",
                      isWip: false,
                      featured: false,
                      summary: "Short summary of the project.",
                      details: "Detailed description of architecture and features.",
                      stack: ["React.js", "Spring Boot"],
                      codeUrl: "https://github.com/yanpich",
                      liveUrl: "",
                    });
                    showNotice("Created new project in portfolio_db.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#ea580c] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#f97316]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="space-y-4">
                {projects.map((proj, idx) => {
                  const rowKey = proj.id ?? idx;
                  return (
                    <div
                      key={rowKey}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#fb923c]">
                          #{idx + 1} · {proj.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            deleteItem("projects", rowKey);
                            showNotice("Deleted project from portfolio_db.");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 font-mono text-[0.68rem] text-red-300 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Delete</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <label className={labelClass}>Title</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { title: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Role</label>
                          <input
                            type="text"
                            value={proj.role}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { role: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Category</label>
                          <select
                            value={proj.category}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { category: e.target.value })
                            }
                            className={inputClass}
                          >
                            <option value="Frontend">Frontend</option>
                            <option value="Backend">Backend</option>
                            <option value="Full-Stack">Full-Stack</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Duration / Label</label>
                          <input
                            type="text"
                            value={proj.duration}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { duration: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className={labelClass}>Summary</label>
                          <textarea
                            rows={2}
                            value={proj.summary}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { summary: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Details Modal Text</label>
                          <textarea
                            rows={2}
                            value={proj.details}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { details: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label className={labelClass}>Tech Stack (comma-separated)</label>
                          <input
                            type="text"
                            value={(proj.stack || []).join(", ")}
                            onChange={(e) =>
                              updateItem("projects", rowKey, {
                                stack: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Code URL</label>
                          <input
                            type="text"
                            value={proj.codeUrl || ""}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { codeUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Live URL</label>
                          <input
                            type="text"
                            value={proj.liveUrl || ""}
                            onChange={(e) =>
                              updateItem("projects", rowKey, { liveUrl: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. EXPERIENCE, EDUCATION & STATS CRUD */}
          {activeTab === "experience" && (
            <div className="space-y-6">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    Work Experience ({workExperience.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      createItem("workExperience", {
                        role: "Full-Stack Developer",
                        company: "TP Solution",
                        duration: "Current",
                        summary: "Building responsive web applications and REST APIs.",
                        tags: ["React.js", "Spring Boot", "MySQL"],
                      });
                      showNotice("Added work experience item.");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#ea580c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#f97316]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Experience</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {workExperience.map((job, idx) => {
                    const rowKey = job.id ?? idx;
                    return (
                      <div
                        key={rowKey}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => deleteItem("workExperience", rowKey)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 font-mono text-[0.68rem] text-red-300 hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div>
                            <label className={labelClass}>Role</label>
                            <input
                              type="text"
                              value={job.role}
                              onChange={(e) =>
                                updateItem("workExperience", rowKey, { role: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Company</label>
                            <input
                              type="text"
                              value={job.company}
                              onChange={(e) =>
                                updateItem("workExperience", rowKey, { company: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Duration</label>
                            <input
                              type="text"
                              value={job.duration}
                              onChange={(e) =>
                                updateItem("workExperience", rowKey, { duration: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className={labelClass}>Summary</label>
                            <textarea
                              rows={2}
                              value={job.summary}
                              onChange={(e) =>
                                updateItem("workExperience", rowKey, { summary: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    Education ({education.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      createItem("education", {
                        degree: "Certification / Program",
                        institution: "Institution Name",
                        period: "2026",
                        highlight: "Completed",
                        details: "Key coursework or achievement.",
                      });
                      showNotice("Added education item.");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#f97316]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Education</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {education.map((edu, idx) => {
                    const rowKey = edu.id ?? idx;
                    return (
                      <div
                        key={rowKey}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => deleteItem("education", rowKey)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 font-mono text-[0.68rem] text-red-300 hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                          <div>
                            <label className={labelClass}>Degree</label>
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) =>
                                updateItem("education", rowKey, { degree: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Institution</label>
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) =>
                                updateItem("education", rowKey, { institution: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Period</label>
                            <input
                              type="text"
                              value={edu.period}
                              onChange={(e) =>
                                updateItem("education", rowKey, { period: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Highlight / GPA</label>
                            <input
                              type="text"
                              value={edu.highlight}
                              onChange={(e) =>
                                updateItem("education", rowKey, { highlight: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="mb-3 font-display text-lg font-bold text-white">Stats Strip</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {stats.map((st, idx) => {
                    const rowKey = st.id ?? idx;
                    return (
                      <div
                        key={rowKey}
                        className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <input
                          type="text"
                          value={st.value}
                          onChange={(e) =>
                            updateItem("stats", rowKey, { value: e.target.value })
                          }
                          className={inputClass}
                          placeholder="Value"
                        />
                        <input
                          type="text"
                          value={st.label}
                          onChange={(e) =>
                            updateItem("stats", rowKey, { label: e.target.value })
                          }
                          className={inputClass}
                          placeholder="Label"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 5. TECH STACK CRUD */}
          {activeTab === "skills" && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold text-white">Tech Stack Groups</h2>
              {techStackGroups.map((group, gIdx) => {
                const groupKey = group.id ?? gIdx;
                return (
                  <div
                    key={group.category || groupKey}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-[#fb923c]">
                        {group.category}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateItem("techStackGroups", groupKey, {
                            items: [...(group.items || []), { name: "New Skill", tag: "Tool" }],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-white hover:border-[#f97316]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Skill</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {(group.items || []).map((item, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) =>
                              updateItem("techStackGroups", groupKey, {
                                items: group.items.map((it, ii) =>
                                  ii === iIdx ? { ...it, name: e.target.value } : it
                                ),
                              })
                            }
                            className={inputClass}
                            placeholder="Skill Name"
                          />
                          <input
                            type="text"
                            value={item.tag}
                            onChange={(e) =>
                              updateItem("techStackGroups", groupKey, {
                                items: group.items.map((it, ii) =>
                                  ii === iIdx ? { ...it, tag: e.target.value } : it
                                ),
                              })
                            }
                            className={inputClass}
                            placeholder="Tag"
                          />
                          <button
                            type="button"
                            aria-label="Remove skill"
                            onClick={() =>
                              updateItem("techStackGroups", groupKey, {
                                items: group.items.filter((_, ii) => ii !== iIdx),
                              })
                            }
                            className="shrink-0 rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 6. JSON DATABASE EXPORT / IMPORT / RESET */}
          {activeTab === "json" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Live <code className="text-[#fb923c]">portfolio_db</code> JSON
                  </h2>
                  <p className="text-xs text-[#94a3b8]">
                    Persisted automatically in <code className="text-[#fb923c]">localStorage</code>{" "}
                    via <code className="text-[#fb923c]">useJsonDatabase</code>. Download to replace{" "}
                    <code className="text-[#fb923c]">src/data/portfolio.json</code> before
                    deploying.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 font-mono text-xs font-semibold text-[#cbd5e1] hover:border-[#f97316] hover:text-white">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json,.json"
                      onChange={handleImportJsonFile}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 font-mono text-xs font-semibold text-[#cbd5e1] hover:border-[#f97316] hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadUpdatedJson}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#f973164d] bg-[#ea580c1f] px-3.5 py-2 font-mono text-xs font-semibold text-[#fed7aa] hover:border-[#f97316] hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Updated JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetDatabase();
                      showNotice("Cleared portfolio_db and reloaded from portfolio.json.");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-red-300 hover:bg-red-500/20"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Database</span>
                  </button>
                </div>
              </div>

              <pre className="max-h-[460px] overflow-auto rounded-xl border border-white/10 bg-[#010104] p-4 font-mono text-xs leading-relaxed text-[#e2e8f0]">
                {jsonString}
              </pre>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
