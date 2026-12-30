import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import API from "../../api/api";

interface TestimonialItem {
  _id?: string;
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
  status: "active" | "inactive";
  createdAt?: string;
}

const emptyForm: TestimonialItem = {
  name: "",
  role: "",
  company: "",
  message: "",
  rating: 5,
  status: "active",
};

interface TestimonialsProps {
  mode?: "add" | "manage" | "edit";
}

export default function Testimonials({ mode = "manage" }: TestimonialsProps) {
  const navigate = useNavigate();
  const { id: routeId } = useParams<{ id: string }>();
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [form, setForm] = useState<TestimonialItem>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(mode === "add" || mode === "edit");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());
      const { data } = await API.get(`/testimonials?${params.toString()}`);
      if (data?.success) {
        setItems(data.data || []);
      }
    } catch {
      setNotice({ type: "error", text: "Failed to load testimonials." });
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    if (mode === "add") {
      setShowForm(true);
      setForm(emptyForm);
      setEditingId(null);
      setNotice(null);
    } else if (mode === "edit" && routeId) {
      setShowForm(true);
      setNotice(null);
      const found = items.find((i) => i._id === routeId);
      if (found) {
        setForm(found);
        setEditingId(found._id || null);
      }
    } else {
      setShowForm(false);
      setEditingId(null);
    }
  }, [mode, routeId, items]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);

    if (!form.name.trim() || !form.message.trim()) {
      setNotice({
        type: "error",
        text: "Client name and testimonial message are required.",
      });
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await API.put(`/testimonials/${editingId}`, form);
        setNotice({ type: "success", text: "Testimonial updated successfully." });
      } else {
        await API.post("/testimonials", form);
        setNotice({ type: "success", text: "Testimonial added and saved to database." });
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      fetchItems();
      navigate("/testimonials/manage");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setNotice({
        type: "error",
        text: axiosErr?.response?.data?.message || "Failed to save testimonial.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: TestimonialItem) => {
    if (!item._id) return;
    navigate(`/testimonials/edit/${item._id}`);
  };

  const handleToggleStatus = async (item: TestimonialItem) => {
    if (!item._id || togglingId === item._id) return;
    const prevStatus = item.status;
    const nextStatus: "active" | "inactive" =
      prevStatus === "active" ? "inactive" : "active";

    setNotice(null);
    setTogglingId(item._id);
    setItems((prev) =>
      prev.map((row) =>
        row._id === item._id ? { ...row, status: nextStatus } : row
      )
    );

    try {
      const { data } = await API.patch(`/testimonials/${item._id}/status`, {
        status: nextStatus,
      });
      setNotice({
        type: "success",
        text:
          data?.message ||
          (nextStatus === "active"
            ? `"${item.name}" is now active on the website.`
            : `"${item.name}" is now inactive (hidden from website).`),
      });
      // If viewing a filtered tab, remove the item that no longer matches
      if (statusFilter !== "all" && statusFilter !== nextStatus) {
        setItems((prev) => prev.filter((row) => row._id !== item._id));
      }
    } catch (err: unknown) {
      // Roll back optimistic update on failure
      setItems((prev) =>
        prev.map((row) =>
          row._id === item._id ? { ...row, status: prevStatus } : row
        )
      );
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setNotice({
        type: "error",
        text:
          axiosErr?.response?.data?.message ||
          "Failed to update testimonial status.",
      });
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !window.confirm("Delete this testimonial?")) return;
    try {
      await API.delete(`/testimonials/${id}`);
      setNotice({ type: "success", text: "Testimonial deleted successfully." });
      fetchItems();
    } catch {
      setNotice({ type: "error", text: "Failed to delete testimonial." });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm bg-gradient-to-r from-slate-50 via-white to-amber-50/40">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-bold text-slate-900">Testimonials</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
              {items.length} Total
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Add and manage client reviews displayed dynamically on your website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              setForm(emptyForm);
              setEditingId(null);
              navigate("/testimonials/manage");
            } else {
              navigate("/testimonials/add");
            }
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-semibold shadow-md shadow-orange-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showForm ? "Cancel" : "Add Testimonial"}
        </button>
      </div>

      {/* Notice */}
      {notice && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            notice.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-200">
            {editingId ? "Edit Testimonial" : "New Client Testimonial"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Client Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Amit Pattnaik"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Role / Designation
              </label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="Founder & CEO"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Company
              </label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Bhubaneswar Travels"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Testimonial Message *
            </label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write the client's review..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setForm({ ...form, rating: star })}
                    aria-label={`Rate ${star} stars`}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        star <= form.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {form.status === "active" ? "Active (Visible)" : "Inactive (Hidden)"}
                </p>
                <p className="text-xs text-slate-500">
                  Toggle visibility on website
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.status === "active"}
                onClick={() =>
                  setForm({
                    ...form,
                    status: form.status === "active" ? "inactive" : "active",
                  })
                }
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  form.status === "active" ? "bg-emerald-500" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    form.status === "active" ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setForm(emptyForm);
                setEditingId(null);
                navigate("/testimonials/manage");
              }}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold hover:from-orange-600 hover:to-orange-700 disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Testimonial"
                  : "Save Testimonial"}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      {!showForm && (
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search testimonials..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 py-2 text-sm focus:bg-white focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "active", "inactive"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize border transition ${
                statusFilter === st
                  ? st === "active"
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : st === "inactive"
                      ? "bg-slate-600 text-white border-slate-600"
                      : "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>
      )}

      {/* Cards Grid */}
      {!showForm && (loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
          Loading testimonials...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <Star className="w-8 h-8 text-amber-400 mx-auto mb-3" />
          <p className="font-semibold text-slate-900">No testimonials found</p>
          <p className="text-sm text-slate-500 mt-1">
            Add your first client testimonial to show it on the live homepage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {items.map((item) => {
            const isActive = item.status === "active";
            const isToggling = togglingId === item._id;

            return (
            <article
              key={item._id}
              className={`bg-white border border-slate-200 border-t-4 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4 ${
                isActive ? "border-t-emerald-500" : "border-t-slate-300 opacity-85"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= item.rating
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Interactive Active / Inactive Toggle */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wide ${
                        isActive ? "text-emerald-700" : "text-slate-500"
                      }`}
                    >
                      {isToggling ? "Saving..." : isActive ? "Active" : "Inactive"}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isActive}
                      aria-label={`Set ${item.name} testimonial to ${
                        isActive ? "inactive" : "active"
                      }`}
                      disabled={isToggling}
                      onClick={() => handleToggleStatus(item)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-wait ${
                        isActive
                          ? "bg-emerald-500 hover:bg-emerald-600 focus:ring-emerald-400"
                          : "bg-slate-300 hover:bg-slate-400 focus:ring-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                          isActive ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed line-clamp-4">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center uppercase shrink-0 ${
                      isActive
                        ? "bg-gradient-to-br from-orange-500 to-amber-500"
                        : "bg-slate-400"
                    }`}
                  >
                    {item.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {[item.role, item.company].filter(Boolean).join(", ") ||
                        "Client"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    aria-label="Edit testimonial"
                    className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    aria-label="Delete testimonial"
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
