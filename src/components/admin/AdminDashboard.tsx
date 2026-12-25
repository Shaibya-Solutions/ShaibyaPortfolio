"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FolderGit2,
  Users,
  Briefcase,
  MessageSquareQuote,
  HelpCircle,
  Image as ImageIcon,
  Database,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Eye,
  Key,
} from "lucide-react";
import {
  loadPortfolioAdmin,
  deleteProject,
  upsertTestimonial,
  upsertCareerRole,
  deleteCareerRole,
  upsertFaq,
  signIn,
  signOut,
} from "@/app/admin/actions";
import { getProjectMediaPoster, getProjectMediaUrl } from "@/lib/imagekit";
import type { Project } from "@/data/projects";
import ImageKitLibrary from "./ImageKitLibrary";
import ProjectEditor from "./ProjectEditor";
import { AdminDialog, AdminSkeleton, BusyLabel } from "./AdminFeedback";

type AdminTab = "projects" | "testimonials" | "careers" | "team" | "faqs" | "media" | "database";

export default function AdminDashboard({ isAuthenticated }: { isAuthenticated: boolean }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("projects");
  const [authKey, setAuthKey] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(isAuthenticated);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [dialogError, setDialogError] = useState("");
  const [removal, setRemoval] = useState<{ kind: "project" | "career"; id: string; name: string } | null>(null);

  // Data states
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<any[]>([]);
  const [careersList, setCareersList] = useState<any[]>([]);
  const [teamList, setTeamList] = useState<any[]>([]);
  const [faqsList, setFaqsList] = useState<any[]>([]);

  // Editing state
  const [editingProject, setEditingProject] = useState<Project | "new" | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);
  const [editingCareer, setEditingCareer] = useState<any | null>(null);
  const [editingFaq, setEditingFaq] = useState<any | null>(null);

  // Filter & Search
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    if (isAuthenticated) void loadAllData();
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await signIn(authKey);
      if (error) {
        setStatusMsg({ type: "error", text: error });
        return;
      }
      setAuthKey("");
      router.refresh();
    } catch {
      setStatusMsg({ type: "error", text: "Unable to sign in right now." });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut();
      router.refresh();
    } catch {
      showStatus("error", "Unable to sign out. Try again.");
      setLoading(false);
    }
  };

  const loadAllData = async () => {
    setRefreshing(true);
    setLoadError("");
    try {
      const { data, error } = await loadPortfolioAdmin();
      if (!data) throw new Error(error);
      setProjectsList(data.projects);
      setTestimonialsList(data.testimonials);
      setCareersList(data.careers);
      setTeamList(data.team);
      setFaqsList(data.faqs);
      setLoaded(true);
    } catch (err: any) {
      setLoadError(err.message || "Unable to load the portfolio.");
    } finally {
      setRefreshing(false);
    }
  };

  const showStatus = (type: "success" | "error", text: string) => {
    setStatusMsg({ type, text });
  };

  // ─── PROJECT HANDLERS ───
  const handleRemove = async () => {
    if (!removal || loading) return;
    setLoading(true);
    setDialogError("");
    try {
      const { error } = removal.kind === "project" ? await deleteProject(removal.id) : await deleteCareerRole(removal.id);
      if (error) throw new Error(error);
      setRemoval(null);
      showStatus("success", `${removal.name} deleted.`);
      await loadAllData();
    } catch (error) {
      setDialogError(error instanceof Error ? error.message : "Unable to delete this item.");
    } finally {
      setLoading(false);
    }
  };

  // ─── TESTIMONIAL HANDLERS ───
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setStatusMsg(null);
    setLoading(true);
    try {
      const { error } = await upsertTestimonial(editingTestimonial);
      if (error) throw new Error(error);
      showStatus("success", "Testimonial saved.");
      setEditingTestimonial(null);
      await loadAllData();
    } catch (err: any) {
      showStatus("error", err.message || "Failed to save testimonial.");
    } finally {
      setLoading(false);
    }
  };

  // ─── CAREER HANDLERS ───
  const handleSaveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setStatusMsg(null);
    setLoading(true);
    try {
      const { error } = await upsertCareerRole(editingCareer);
      if (error) throw new Error(error);
      showStatus("success", "Career opening saved.");
      setEditingCareer(null);
      await loadAllData();
    } catch (err: any) {
      showStatus("error", err.message || "Failed to save career role.");
    } finally {
      setLoading(false);
    }
  };

  // ─── FAQ HANDLERS ───
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setStatusMsg(null);
    setLoading(true);
    try {
      const { error } = await upsertFaq(editingFaq);
      if (error) throw new Error(error);
      showStatus("success", "FAQ saved.");
      setEditingFaq(null);
      await loadAllData();
    } catch (err: any) {
      showStatus("error", err.message || "Failed to save FAQ.");
    } finally {
      setLoading(false);
    }
  };

  const dataPanel = activeTab !== "media" && activeTab !== "database";
  const showData = !dataPanel || loaded;
  const visibleProjects = projectsList.filter((project) =>
    [project.name, project.slug, project.client, project.type].some((value) =>
      value?.toLowerCase().includes(searchTerm.trim().toLowerCase())
    )
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-slate-100">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-6 text-sky-400">
            <Key className="w-6 h-6" />
          </div>
          <h1 className="mb-2 text-2xl font-bold tracking-tight !text-white">Shaibya CMS Admin</h1>
          <p className="mb-6 text-sm text-slate-300">Sign in to manage portfolio content and media.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="portfolio-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Portfolio admin password
              </label>
              <input
                id="portfolio-password"
                type="password"
                autoComplete="current-password"
                maxLength={256}
                required
                value={authKey}
                onChange={(e) => setAuthKey(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            {statusMsg && (
              <p role="alert" className={`text-xs ${statusMsg.type === "error" ? "text-rose-400" : "text-emerald-400"}`}>
                {statusMsg.text}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium transition-colors shadow-lg shadow-sky-500/20"
            >
              {loading ? <BusyLabel>Signing in…</BusyLabel> : "Sign In to CMS"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <button type="button" disabled={loading} onClick={handleLogout} className="min-h-11 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium">
            Sign out
          </button>
          <span className="size-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <h1 className="font-bold text-lg text-white">Shaibya CMS</h1>
          <span className="hidden rounded-full border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 font-mono text-xs text-sky-400 sm:inline">
            schema: shaibya_portfolio
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadAllData}
            disabled={loading || refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "motion-safe:animate-spin" : ""}`} />
            {refreshing ? "Refreshing…" : "Refresh"}
          </button>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-medium transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            View Live Site
          </a>
        </div>
      </header>

      {/* Status banner */}
      {statusMsg && (
        <div
          role={statusMsg.type === "error" ? "alert" : "status"}
          className={`px-6 py-2.5 flex items-center gap-2 text-xs font-medium ${
            statusMsg.type === "success" ? "bg-emerald-950/80 text-emerald-300 border-b border-emerald-800" : "bg-rose-950/80 text-rose-300 border-b border-rose-800"
          }`}
        >
          {statusMsg.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {statusMsg.text}
          <button type="button" onClick={() => setStatusMsg(null)} className="ml-auto min-h-8 underline">Dismiss</button>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Tabs */}
        <nav aria-label="CMS sections" className="grid w-full shrink-0 grid-cols-2 content-start gap-1 border-b border-slate-800 bg-slate-900/50 p-3 sm:grid-cols-3 md:w-60 md:grid-cols-1 md:border-b-0 md:border-r md:p-4">
          <button
            onClick={() => { setActiveTab("projects"); setEditingProject(null); }}
            aria-current={activeTab === "projects" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "projects" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-4 h-4" />
              <span>Projects</span>
            </div>
            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full">{loaded ? projectsList.length : "—"}</span>
          </button>

          <button
            onClick={() => { setActiveTab("testimonials"); setEditingTestimonial(null); }}
            aria-current={activeTab === "testimonials" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "testimonials" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <MessageSquareQuote className="w-4 h-4" />
              <span>Testimonials</span>
            </div>
            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full">{loaded ? testimonialsList.length : "—"}</span>
          </button>

          <button
            onClick={() => { setActiveTab("careers"); setEditingCareer(null); }}
            aria-current={activeTab === "careers" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "careers" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4" />
              <span>Careers / Roles</span>
            </div>
            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full">{loaded ? careersList.length : "—"}</span>
          </button>

          <button
            onClick={() => setActiveTab("team")}
            aria-current={activeTab === "team" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "team" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Users className="w-4 h-4" />
              <span>Team Members</span>
            </div>
            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full">{loaded ? teamList.length : "—"}</span>
          </button>

          <button
            onClick={() => { setActiveTab("faqs"); setEditingFaq(null); }}
            aria-current={activeTab === "faqs" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "faqs" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4" />
              <span>FAQs</span>
            </div>
            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full">{loaded ? faqsList.length : "—"}</span>
          </button>

          <button
            onClick={() => setActiveTab("media")}
            aria-current={activeTab === "media" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "media" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ImageIcon className="w-4 h-4" />
              <span>ImageKit Assets</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("database")}
            aria-current={activeTab === "database" ? "page" : undefined}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "database" ? "bg-sky-500/10 text-sky-400 border border-sky-500/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Database className="w-4 h-4" />
              <span>SQL Migration</span>
            </div>
          </button>
        </nav>

        {/* Content Area */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl [&_h2]:!text-white [&_h3]:!text-white [&_button:disabled]:opacity-55">
          <div className="mb-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 to-sky-950 px-5 py-4">
            <p className="text-sm font-semibold text-sky-200">Portfolio workspace</p>
            <p className="mt-1 text-sm text-slate-300">{loaded ? `${projectsList.length} projects · ${careersList.length} career roles` : "Manage projects, public content and ImageKit media."}</p>
          </div>
          {dataPanel && !loaded && refreshing && <AdminSkeleton label="Loading portfolio data…" />}
          {dataPanel && loadError && <div role="alert" className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-rose-900 bg-rose-950/40 p-4 text-sm text-rose-200">
            {loadError}
            <button type="button" disabled={refreshing} onClick={loadAllData} className="min-h-11 underline">Retry loading</button>
          </div>}
          {removal && <AdminDialog title="Confirm deletion" busy={loading} onClose={() => setRemoval(null)}>
            <p className="text-sm text-slate-300">Permanently delete {removal.name}?</p>
            {dialogError && <p role="alert" className="mt-4 text-sm text-rose-300">{dialogError}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" disabled={loading} onClick={() => setRemoval(null)} className="min-h-11 rounded-lg bg-slate-800 px-4">Cancel</button>
              <button type="button" disabled={loading} onClick={handleRemove} className="min-h-11 rounded-lg bg-rose-700 px-4 font-semibold">{loading ? <BusyLabel>Deleting…</BusyLabel> : "Delete permanently"}</button>
            </div>
          </AdminDialog>}
          {/* TAB 1: PROJECTS */}
          {showData && activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Projects Management</h2>
                  <p className="text-xs text-slate-400">
                    Add or update portfolio websites, custom solutions, and R&D MVPs.
                  </p>
                </div>
                <button
                  onClick={() => setEditingProject("new")}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add New Project
                </button>
              </div>

              {editingProject && (
                <ProjectEditor
                  key={editingProject === "new" ? "new" : editingProject.slug}
                  project={editingProject === "new" ? null : editingProject}
                  onCancel={() => setEditingProject(null)}
                  onSaved={(name) => {
                    setEditingProject(null);
                    showStatus("success", `Project "${name}" saved.`);
                    void loadAllData();
                  }}
                />
              )}

              {/* Projects List Table */}
              <label className="block max-w-sm text-sm text-slate-300">
                Search projects
                <input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)}
                  className="mt-2 block min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                  placeholder="Name, slug, client or type" />
              </label>
              {!visibleProjects.length && <p role="status" className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-300">{searchTerm.trim() ? "No projects match your search." : "No projects yet. Add a project to get started."}</p>}
              <div className="border border-slate-800 rounded-xl overflow-x-auto bg-slate-900/40">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-800/60 text-slate-400 uppercase font-semibold">
                    <tr>
                      <th className="p-3">Thumbnail</th>
                      <th className="p-3">Name / Slug</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Client</th>
                      <th className="p-3">Featured</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {visibleProjects.map((p) => (
                      <tr key={p.slug} className="hover:bg-slate-800/30">
                        <td className="p-3">
                          <img
                            src={getProjectMediaPoster(getProjectMediaUrl(p.thumbnail), 160) || undefined}
                            alt={p.name}
                            loading="lazy"
                            className="w-16 h-10 object-cover rounded border border-slate-800 bg-slate-950"
                          />
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-white">{p.name}</div>
                          <div className="text-[11px] text-slate-400 font-mono">{p.slug}</div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-slate-800 text-slate-300">
                            {p.type}
                          </span>
                        </td>
                        <td className="p-3 text-slate-300">{p.client}</td>
                        <td className="p-3">
                          {p.featured ? (
                            <span className="text-emerald-400 font-medium">★ Yes</span>
                          ) : (
                            <span className="text-slate-500">No</span>
                          )}
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => setEditingProject(p)}
                            aria-label={`Edit ${p.name}`}
                            className="p-1.5 rounded hover:bg-slate-800 text-sky-400"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            disabled={loading || refreshing}
                            onClick={() => { setDialogError(""); setRemoval({ kind: "project", id: p.slug, name: p.name }); }}
                            aria-label={`Delete ${p.name}`}
                            className="p-1.5 rounded hover:bg-slate-800 text-rose-400"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: TESTIMONIALS */}
          {showData && activeTab === "testimonials" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Client Testimonials</h2>
                  <p className="text-xs text-slate-400">Manage stored client quotes. Homepage publication requires approval.</p>
                </div>
                <button
                  onClick={() => { setStatusMsg(null); setEditingTestimonial({
                      title: "",
                      rating: 5,
                      text: "",
                      author: "",
                      role: "",
                    }); }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                >
                  <Plus className="w-4 h-4" />
                  Add Testimonial
                </button>
              </div>

              {editingTestimonial && (
                <AdminDialog title="Testimonial" busy={loading} onClose={() => { setStatusMsg(null); setEditingTestimonial(null); }}>
                <form onSubmit={handleSaveTestimonial}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4"
                >
                  <fieldset disabled={loading} className="min-w-0 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="testimonial-author" className="block text-xs text-slate-300 mb-1">Author</label>
                      <input
                        id="testimonial-author"
                        type="text"
                        value={editingTestimonial.author || ""}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor="testimonial-role-company" className="block text-xs text-slate-300 mb-1">Role / Company</label>
                      <input
                        id="testimonial-role-company"
                        type="text"
                        value={editingTestimonial.role || ""}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="testimonial-headline-title" className="block text-xs text-slate-300 mb-1">Headline / Title</label>
                    <input
                      id="testimonial-headline-title"
                      type="text"
                      value={editingTestimonial.title || ""}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, title: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="testimonial-review-text" className="block text-xs text-slate-300 mb-1">Review Text</label>
                    <textarea
                      id="testimonial-review-text"
                      rows={3}
                      value={editingTestimonial.text || ""}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, text: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                    />
                  </div>
                  {statusMsg?.type === "error" && <p role="alert" className="text-sm text-rose-300">{statusMsg.text}</p>}
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(null)}
                      className="px-3 py-1.5 text-xs text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                    >
                      {loading ? <BusyLabel>Saving…</BusyLabel> : "Save Testimonial"}
                    </button>
                  </div>
                </fieldset>
                </form>
                </AdminDialog>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {!testimonialsList.length && <p role="status" className="rounded-xl border border-slate-800 p-5 text-sm text-slate-300">No testimonials yet.</p>}
                {testimonialsList.map((t, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-sm text-sky-400">{t.title}</span>
                        <span className="text-amber-400 text-xs">{"★".repeat(t.rating || 5)}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed italic mb-4">"{t.text}"</p>
                    </div>
                    <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
                      <div>
                        <div className="font-medium text-xs text-white">{t.author}</div>
                        <div className="text-[11px] text-slate-400">{t.role}</div>
                      </div>
                      <button
                        onClick={() => { setStatusMsg(null); setEditingTestimonial(t); }}
                        className="p-1.5 rounded hover:bg-slate-800 text-sky-400"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CAREERS */}
          {showData && activeTab === "careers" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Careers & Open Roles</h2>
                  <p className="text-xs text-slate-400">Manage job postings on /careers page.</p>
                </div>
                <button
                  onClick={() => { setStatusMsg(null); setEditingCareer({
                      role_id: "role-" + Date.now().toString().slice(-4),
                      title: "",
                      team: "Engineering",
                      experience: "1-2 years",
                      description: "",
                      responsibilities: ["Develop robust features", "Maintain code quality"],
                      application_note: "Share your CV and portfolio link.",
                      is_active: true,
                    }); }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                >
                  <Plus className="w-4 h-4" />
                  Post New Role
                </button>
              </div>

              {editingCareer && (
                <AdminDialog title="Career role" busy={loading} onClose={() => { setStatusMsg(null); setEditingCareer(null); }}>
                <form onSubmit={handleSaveCareer}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4"
                >
                  <fieldset disabled={loading} className="min-w-0 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="career-role-identifier-slug-" className="block text-xs text-slate-300 mb-1">Role Identifier (Slug)</label>
                      <input
                        id="career-role-identifier-slug-"
                        type="text"
                        value={editingCareer.role_id || ""}
                        onChange={(e) => setEditingCareer({ ...editingCareer, role_id: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label htmlFor="career-role-title" className="block text-xs text-slate-300 mb-1">Role Title</label>
                      <input
                        id="career-role-title"
                        type="text"
                        value={editingCareer.title || ""}
                        onChange={(e) => setEditingCareer({ ...editingCareer, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor="career-team-department" className="block text-xs text-slate-300 mb-1">Team / Department</label>
                      <input
                        id="career-team-department"
                        type="text"
                        value={editingCareer.team || ""}
                        onChange={(e) => setEditingCareer({ ...editingCareer, team: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="career-description" className="block text-xs text-slate-300 mb-1">Description</label>
                    <textarea
                      id="career-description"
                      rows={2}
                      value={editingCareer.description || ""}
                      onChange={(e) => setEditingCareer({ ...editingCareer, description: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                    />
                  </div>

                  {statusMsg?.type === "error" && <p role="alert" className="text-sm text-rose-300">{statusMsg.text}</p>}
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingCareer(null)}
                      className="px-3 py-1.5 text-xs text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                    >
                      {loading ? <BusyLabel>Saving…</BusyLabel> : "Save Role"}
                    </button>
                  </div>
                </fieldset>
                </form>
                </AdminDialog>
              )}

              <div className="space-y-3">
                {!careersList.length && <p role="status" className="rounded-xl border border-slate-800 p-5 text-sm text-slate-300">No career roles yet.</p>}
                {careersList.map((job) => (
                  <div
                    key={job.id}
                    className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-white">{job.title}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                          {job.team}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{job.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setStatusMsg(null); setEditingCareer({
                            id: job.id,
                            role_id: job.role_id,
                            title: job.title,
                            team: job.team,
                            experience: job.experience,
                            description: job.description,
                            responsibilities: job.responsibilities,
                            application_note: job.application_note,
                            is_active: job.is_active,
                          }); }}
                        className="p-2 rounded hover:bg-slate-800 text-sky-400"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        disabled={loading || refreshing}
                        onClick={() => { setDialogError(""); setRemoval({ kind: "career", id: job.id, name: job.title }); }}
                        aria-label={`Delete ${job.title}`}
                        className="p-2 rounded hover:bg-slate-800 text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TEAM */}
          {showData && activeTab === "team" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Team Members</h2>
                <p className="text-xs text-slate-400">Read-only team records stored in the CMS.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {!teamList.length && <p role="status" className="rounded-xl border border-slate-800 p-5 text-sm text-slate-300">No team records yet.</p>}
                {teamList.map((member, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                        style={{ backgroundColor: `${member.color || "#0ea5e9"}22`, color: member.color || "#0ea5e9" }}
                      >
                        {member.day_job?.[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-white">{member.day_job}</div>
                        <div className="text-[11px] text-slate-400">{member.location}</div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 mb-2">{member.night_skill}</p>
                    <p className="text-[11px] text-slate-500 italic">"{member.hover_quote}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: FAQS */}
          {showData && activeTab === "faqs" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">FAQs</h2>
                  <p className="text-xs text-slate-400">Frequently Asked Questions on homepage & Schema.org.</p>
                </div>
                <button
                  onClick={() => { setStatusMsg(null); setEditingFaq({ question: "", answer: "" }); }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                >
                  <Plus className="w-4 h-4" />
                  Add FAQ
                </button>
              </div>

              {editingFaq && (
                <AdminDialog title="FAQ" busy={loading} onClose={() => { setStatusMsg(null); setEditingFaq(null); }}>
                <form onSubmit={handleSaveFaq} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                  <fieldset disabled={loading} className="min-w-0 space-y-4">
                  <div>
                    <label htmlFor="faq-question" className="block text-xs text-slate-300 mb-1">Question</label>
                    <input
                      id="faq-question"
                      type="text"
                      value={editingFaq.question || ""}
                      onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="faq-answer" className="block text-xs text-slate-300 mb-1">Answer</label>
                    <textarea
                      id="faq-answer"
                      rows={3}
                      value={editingFaq.answer || ""}
                      onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-700 text-xs"
                    />
                  </div>
                  {statusMsg?.type === "error" && <p role="alert" className="text-sm text-rose-300">{statusMsg.text}</p>}
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingFaq(null)}
                      className="px-3 py-1.5 text-xs text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold"
                    >
                      {loading ? <BusyLabel>Saving…</BusyLabel> : "Save FAQ"}
                    </button>
                  </div>
                </fieldset>
                </form>
                </AdminDialog>
              )}

              <div className="space-y-3">
                {!faqsList.length && <p role="status" className="rounded-xl border border-slate-800 p-5 text-sm text-slate-300">No FAQs yet.</p>}
                {faqsList.map((faq, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm text-sky-400">{faq.question || faq.q}</h3>
                      <button
                        onClick={() => { setStatusMsg(null); setEditingFaq({ id: faq.id, question: faq.question || faq.q, answer: faq.answer || faq.a }); }}
                        className="p-1 rounded hover:bg-slate-800 text-sky-400"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{faq.answer || faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "media" && (
            <section className="space-y-4" aria-label="ImageKit library">
              <h2 className="text-xl font-bold !text-white">ImageKit library</h2>
              <ImageKitLibrary />
            </section>
          )}

          {/* TAB 7: SQL MIGRATION */}
          {activeTab === "database" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">SQL Migration for Supabase</h2>
                <p className="text-xs text-slate-400">
                  Migration reference for schema <code className="text-sky-400 font-mono">shaibya_portfolio</code> on the shared project. Apply the checked-in migrations in order.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="min-w-0 break-all text-xs font-mono text-slate-400">
                    supabase/migrations/
                  </span>
                  <a
                    href="https://supabase.com/dashboard/project/hbhumkwhlwmbwoxnyvms/sql"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-medium"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Supabase SQL Editor
                  </a>
                </div>

                <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 max-h-96 overflow-y-auto leading-relaxed border border-slate-800">
                  <ol className="list-decimal space-y-2 pl-5 [overflow-wrap:anywhere]">
                    <li>20261109_shaibya_portfolio.sql</li>
                    <li>20261123000000_secure_portfolio_cms.sql</li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
