import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Edit3,
  FileText,
  Globe,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import API from "../../api/api";

interface PageSeoItem {
  _id?: string;
  pageKey: string;
  pageName: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
  schemaJson: string;
}

const PRESET_PAGES = [
  // Main Pages
  { group: "Main Pages", pageKey: "home", pageName: "Home Page", path: "/" },
  { group: "Main Pages", pageKey: "about", pageName: "About Us", path: "/about" },
  { group: "Main Pages", pageKey: "services", pageName: "Services", path: "/services" },
  { group: "Main Pages", pageKey: "projects", pageName: "Projects", path: "/projects" },
  { group: "Main Pages", pageKey: "blogs", pageName: "Blogs", path: "/blogs" },
  { group: "Main Pages", pageKey: "career", pageName: "Career", path: "/career" },
  { group: "Main Pages", pageKey: "contact", pageName: "Contact Us", path: "/contact" },
  // Service Pages
  {
    group: "Service Pages",
    pageKey: "service-web-development",
    pageName: "Web Development",
    path: "/services/web-development",
  },
  {
    group: "Service Pages",
    pageKey: "service-mobile-app-development",
    pageName: "Mobile App Development",
    path: "/services/mobile-app-development",
  },
  {
    group: "Service Pages",
    pageKey: "service-ui-ux-design",
    pageName: "UI/UX Design",
    path: "/services/ui-ux-design",
  },
  {
    group: "Service Pages",
    pageKey: "service-ai-chatbot-integration",
    pageName: "AI Chatbot Integration",
    path: "/services/ai-chatbot-integration",
  },
  {
    group: "Service Pages",
    pageKey: "service-business-automation",
    pageName: "Business Automation",
    path: "/services/business-automation",
  },
  {
    group: "Service Pages",
    pageKey: "service-custom-software-development",
    pageName: "Custom Software Development",
    path: "/services/custom-software-development",
  },
  {
    group: "Service Pages",
    pageKey: "service-seo-services",
    pageName: "SEO Services",
    path: "/services/seo-services",
  },
  {
    group: "Service Pages",
    pageKey: "service-digital-marketing",
    pageName: "Digital Marketing",
    path: "/services/digital-marketing",
  },
  // Project Case Studies
  {
    group: "Project Case Studies",
    pageKey: "project-pioneer-realty",
    pageName: "Pioneer Realty Case Study",
    path: "/projects/pioneer-realty-website",
  },
  {
    group: "Project Case Studies",
    pageKey: "project-freedom-constructions",
    pageName: "Freedom Constructions Case Study",
    path: "/projects/freedom-constructions-website",
  },
  {
    group: "Project Case Studies",
    pageKey: "project-advenza",
    pageName: "Advenza Tours & Travel Case Study",
    path: "/projects/advenza-tours-travel-website",
  },
  {
    group: "Project Case Studies",
    pageKey: "project-freedom-odisha",
    pageName: "Freedom Odisha NGO Case Study",
    path: "/projects/freedom-odisha-ngo-website",
  },
];

const PRESET_GROUPS = ["Main Pages", "Service Pages", "Project Case Studies"] as const;

const emptyForm: PageSeoItem = {
  pageKey: "",
  pageName: "",
  path: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  robots: "index, follow",
  schemaJson: "",
};

interface PageSeoProps {
  mode?: "add" | "manage";
}

export default function PageSeo({ mode = "manage" }: PageSeoProps) {
  const navigate = useNavigate();
  const [items, setItems] = useState<PageSeoItem[]>([]);
  const [form, setForm] = useState<PageSeoItem>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(mode === "add");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [robotsFilter, setRobotsFilter] = useState<"all" | "index" | "noindex">("all");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/seo");
      if (data?.success) {
        setItems(data.data || []);
      }
    } catch {
      setMessage({ type: "error", text: "Failed to load Page SEO records." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  useEffect(() => {
    if (mode === "add") {
      setShowForm(true);
      setForm(emptyForm);
      setEditingId(null);
      setMessage(null);
    } else {
      setShowForm(false);
    }
  }, [mode]);

  const handlePresetSelect = (pageKey: string) => {
    const preset = PRESET_PAGES.find((p) => p.pageKey === pageKey);
    if (!preset) return;
    const existing = items.find(
      (i) => i.pageKey === preset.pageKey || i.path === preset.path
    );
    if (existing) {
      setForm(existing);
      setEditingId(existing._id || null);
    } else {
      setForm({
        ...emptyForm,
        pageKey: preset.pageKey,
        pageName: preset.pageName,
        path: preset.path,
        canonicalUrl: `https://creovatetechnologies.in${preset.path}`,
      });
      setEditingId(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!form.pageKey.trim() || !form.pageName.trim() || !form.path.trim()) {
      setMessage({
        type: "error",
        text: "Page Name, Page Key, and Route Path are required.",
      });
      return;
    }

    if (form.schemaJson.trim()) {
      try {
        JSON.parse(form.schemaJson);
      } catch {
        setMessage({
          type: "error",
          text: "Schema Markup (JSON-LD) must be valid JSON.",
        });
        return;
      }
    }

    setSaving(true);
    try {
      if (editingId) {
        await API.put(`/seo/${editingId}`, form);
        setMessage({
          type: "success",
          text: "Page SEO updated and live on the website.",
        });
      } else {
        await API.post("/seo", form);
        setMessage({
          type: "success",
          text: "Page SEO saved and live on the website.",
        });
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      fetchRecords();
      navigate("/page-seo/manage");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setMessage({
        type: "error",
        text:
          axiosErr?.response?.data?.message || "Failed to save Page SEO record.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: PageSeoItem) => {
    setForm(item);
    setEditingId(item._id || null);
    setShowForm(true);
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id?: string) => {
    if (!id || !window.confirm("Delete this Page SEO override?")) return;
    try {
      await API.delete(`/seo/${id}`);
      setMessage({ type: "success", text: "Page SEO record deleted." });
      fetchRecords();
    } catch {
      setMessage({ type: "error", text: "Failed to delete Page SEO record." });
    }
  };

  const schemaStatus = (() => {
    if (!form.schemaJson.trim()) return null;
    try {
      JSON.parse(form.schemaJson);
      return "valid";
    } catch {
      return "invalid";
    }
  })();

  return (
    <div className="space-y-6">
      {/* Feedback Banner */}
      {message && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            message.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Create / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
        >
          {/* Form Top Header */}
          <div className="px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5 text-white" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  {editingId ? "Edit Page SEO Configuration" : "Add / Configure Page SEO"}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Overrides are fetched dynamically on the live website for each route.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[290px]">
              <label className="sr-only" htmlFor="preset-page-select">
                Quick Select Page
              </label>
              <select
                id="preset-page-select"
                onChange={(e) => handlePresetSelect(e.target.value)}
                defaultValue=""
                className="w-full rounded-xl border border-white/15 bg-white/10 backdrop-blur px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/30"
              >
                <option value="" disabled className="text-slate-800">
                  Quick Select Page (Main, Services, Projects)...
                </option>
                {PRESET_GROUPS.map((group) => (
                  <optgroup key={group} label={group} className="text-slate-900 font-semibold">
                    {PRESET_PAGES.filter((p) => p.group === group).map((p) => (
                      <option key={p.pageKey} value={p.pageKey} className="text-slate-800 font-normal">
                        {p.pageName} ({p.path})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* Section 1: Page Identity */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200/80">
                <Globe className="w-4 h-4 text-cyan-600 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Page Identity
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Page Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.pageName}
                    onChange={(e) => setForm({ ...form, pageName: e.target.value })}
                    placeholder="Web Development"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Page Key *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.pageKey}
                    onChange={(e) => setForm({ ...form, pageKey: e.target.value })}
                    placeholder="service-web-development"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 font-mono focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Route Path *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.path}
                    onChange={(e) => setForm({ ...form, path: e.target.value })}
                    placeholder="/services/web-development"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 font-mono focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Search Engine Metadata + Live Preview */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
                  <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Search Engine Metadata
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Meta Title
                      </label>
                      <span
                        className={`text-[11px] font-semibold ${
                          form.metaTitle.length > 60
                            ? "text-amber-600"
                            : "text-slate-400"
                        }`}
                      >
                        {form.metaTitle.length}/60
                      </span>
                    </div>
                    <input
                      type="text"
                      value={form.metaTitle}
                      onChange={(e) =>
                        setForm({ ...form, metaTitle: e.target.value })
                      }
                      placeholder="Web Development Company in Bhubaneswar | Creovate"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Canonical URL
                    </label>
                    <input
                      type="text"
                      value={form.canonicalUrl}
                      onChange={(e) =>
                        setForm({ ...form, canonicalUrl: e.target.value })
                      }
                      placeholder="https://creovatetechnologies.in/services/web-development"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Meta Description
                    </label>
                    <span
                      className={`text-[11px] font-semibold ${
                        form.metaDescription.length > 160
                          ? "text-amber-600"
                          : "text-slate-400"
                      }`}
                    >
                      {form.metaDescription.length}/160
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm({ ...form, metaDescription: e.target.value })
                    }
                    placeholder="Write a clear summary for search engines and AI answers..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Meta Keywords
                    </label>
                    <input
                      type="text"
                      value={form.metaKeywords}
                      onChange={(e) =>
                        setForm({ ...form, metaKeywords: e.target.value })
                      }
                      placeholder="web development, mern stack, bhubaneswar"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Robots Directive
                    </label>
                    <select
                      value={form.robots}
                      onChange={(e) => setForm({ ...form, robots: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                    >
                      <option value="index, follow">index, follow</option>
                      <option value="noindex, follow">noindex, follow</option>
                      <option value="noindex, nofollow">noindex, nofollow</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Live SERP Preview */}
              <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2.5 border-b border-blue-100/80">
                    <Search className="w-4 h-4 text-blue-600 shrink-0" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                      Google Search Preview
                    </h4>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm space-y-1.5">
                    <p className="text-[11px] text-emerald-700 truncate font-medium">
                      {form.canonicalUrl ||
                        `https://creovatetechnologies.in${form.path || "/"}`}
                    </p>
                    <p className="text-base font-semibold text-blue-700 leading-snug line-clamp-2 break-words">
                      {form.metaTitle || `${form.pageName || "Page Title"} | Creovate Technologies`}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 break-words">
                      {form.metaDescription ||
                        "Your page meta description will appear here in Google search results and AI answer snippets."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 font-semibold">
                    Robots: {form.robots || "index, follow"}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full border font-semibold ${
                      schemaStatus === "valid"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : schemaStatus === "invalid"
                          ? "bg-red-50 border-red-200 text-red-700"
                          : "bg-white border-slate-200 text-slate-500"
                    }`}
                  >
                    Schema:{" "}
                    {schemaStatus === "valid"
                      ? "Valid JSON-LD"
                      : schemaStatus === "invalid"
                        ? "Invalid JSON"
                        : "Default"}
                  </span>
                </div>
              </div>
            </div>

            {/* Section 3: Open Graph / Social Sharing */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
                <Share2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Open Graph &amp; Social Sharing
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    OG Title
                  </label>
                  <input
                    type="text"
                    value={form.ogTitle}
                    onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
                    placeholder="Optional social share title"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    OG Description
                  </label>
                  <input
                    type="text"
                    value={form.ogDescription}
                    onChange={(e) =>
                      setForm({ ...form, ogDescription: e.target.value })
                    }
                    placeholder="Optional social share description"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    OG Image URL
                  </label>
                  <input
                    type="text"
                    value={form.ogImage}
                    onChange={(e) => setForm({ ...form, ogImage: e.target.value })}
                    placeholder="https://creovatetechnologies.in/..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Schema Markup (JSON-LD) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Schema Markup (JSON-LD)
                  </h4>
                </div>
                {schemaStatus === "valid" && (
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    Valid JSON
                  </span>
                )}
                {schemaStatus === "invalid" && (
                  <span className="text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
                    Invalid JSON
                  </span>
                )}
              </div>
              <textarea
                rows={6}
                value={form.schemaJson}
                onChange={(e) => setForm({ ...form, schemaJson: e.target.value })}
                placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "Service",\n  "name": "Web Development"\n}`}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 font-mono text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setForm(emptyForm);
                  setEditingId(null);
                  navigate("/page-seo/manage");
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold shadow-sm hover:from-orange-600 hover:to-orange-700 disabled:opacity-60 transition"
              >
                {saving ? "Saving..." : editingId ? "Update Page SEO" : "Save Page SEO"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Manage View: KPIs, Search/Filter & Records Table */}
      {!showForm && (() => {
        const totalCount = items.length;
        const indexableCount = items.filter((i) =>
          (i.robots || "index, follow").toLowerCase().includes("index") &&
          !(i.robots || "").toLowerCase().includes("noindex")
        ).length;
        const schemaCount = items.filter((i) => i.schemaJson?.trim()).length;
        const ogCount = items.filter(
          (i) => i.ogTitle?.trim() || i.ogDescription?.trim() || i.ogImage?.trim()
        ).length;

        const q = search.trim().toLowerCase();
        const filteredItems = items.filter((item) => {
          const robotsVal = (item.robots || "index, follow").toLowerCase();
          const isNoindex = robotsVal.includes("noindex");
          if (robotsFilter === "index" && isNoindex) return false;
          if (robotsFilter === "noindex" && !isNoindex) return false;
          if (!q) return true;
          return (
            item.pageName?.toLowerCase().includes(q) ||
            item.path?.toLowerCase().includes(q) ||
            item.pageKey?.toLowerCase().includes(q) ||
            item.metaTitle?.toLowerCase().includes(q) ||
            item.metaKeywords?.toLowerCase().includes(q)
          );
        });

        return (
          <div className="space-y-5">
            {/* Summary KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 border-t-4 border-t-cyan-500 rounded-xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Configured Pages
                  </p>
                  <p className="text-2xl font-extrabold text-cyan-700 mt-1">
                    {totalCount}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </span>
              </div>
              <div className="bg-white border border-slate-200 border-t-4 border-t-emerald-500 rounded-xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Indexable Pages
                  </p>
                  <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                    {indexableCount}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </span>
              </div>
              <div className="bg-white border border-slate-200 border-t-4 border-t-indigo-500 rounded-xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    With JSON-LD Schema
                  </p>
                  <p className="text-2xl font-extrabold text-indigo-700 mt-1">
                    {schemaCount}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </span>
              </div>
              <div className="bg-white border border-slate-200 border-t-4 border-t-orange-500 rounded-xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Open Graph Ready
                  </p>
                  <p className="text-2xl font-extrabold text-orange-600 mt-1">
                    {ogCount}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </span>
              </div>
            </div>

            {/* Table Card with Search & Filter */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 bg-gradient-to-r from-cyan-50/60 via-white to-slate-50 border-b border-slate-200 flex flex-col md:flex-row gap-3 md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by page name, path, title, or keywords..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { key: "all", label: "All Pages" },
                      { key: "index", label: "Indexable" },
                      { key: "noindex", label: "Noindex" },
                    ] as const
                  ).map(({ key, label }) => {
                    const active = robotsFilter === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setRobotsFilter(key)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                          active
                            ? key === "index"
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                              : key === "noindex"
                                ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                                : "bg-slate-900 text-white border-slate-900 shadow-sm"
                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                  <span className="text-xs font-semibold text-slate-400 pl-1">
                    {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                {loading ? (
                  <div className="p-10 text-center text-sm text-slate-500">
                    Loading Page SEO records...
                  </div>
                ) : filteredItems.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-50 text-cyan-500 flex items-center justify-center mb-3">
                      <Globe className="w-6 h-6" />
                    </div>
                    <p className="font-semibold text-slate-900">
                      No Page SEO entries found
                    </p>
                    <p className="text-sm text-slate-500 mt-1 mb-4">
                      Try a different search or configure SEO metadata for your pages.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/page-seo/add")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold hover:from-orange-600 hover:to-orange-700"
                    >
                      <Plus className="w-4 h-4" />
                      Add Page SEO
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-[11px] text-slate-500 uppercase tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="px-5 py-3.5 font-bold">Page &amp; Route</th>
                        <th className="px-5 py-3.5 font-bold">SEO Preview</th>
                        <th className="px-5 py-3.5 font-bold">Schema</th>
                        <th className="px-5 py-3.5 font-bold">Robots</th>
                        <th className="px-5 py-3.5 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredItems.map((item) => {
                        const isNoindex = (item.robots || "")
                          .toLowerCase()
                          .includes("noindex");
                        return (
                          <tr
                            key={item._id || item.pageKey}
                            className="hover:bg-cyan-50/30 transition-colors"
                          >
                            <td className="px-5 py-4 whitespace-nowrap">
                              <p className="font-semibold text-slate-900">
                                {item.pageName}
                              </p>
                              <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-100 text-cyan-700 text-[11px] font-mono">
                                {item.path}
                              </span>
                            </td>
                            <td className="px-5 py-4 max-w-md">
                              <p className="font-medium text-blue-700 truncate">
                                {item.metaTitle || "No meta title set"}
                              </p>
                              <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                {item.metaDescription || "No meta description set"}
                              </p>
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                              {item.schemaJson?.trim() ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold">
                                  <Code2 className="w-3 h-3" />
                                  JSON-LD
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
                                  Default
                                </span>
                              )}
                            </td>
                            <td className="px-5 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                                  isNoindex
                                    ? "bg-amber-50 text-amber-700 border-amber-200"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isNoindex ? "bg-amber-500" : "bg-emerald-500"
                                  }`}
                                />
                                {item.robots || "index, follow"}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEdit(item)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100 rounded-lg transition"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item._id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 border border-red-100 hover:bg-red-100 rounded-lg transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
