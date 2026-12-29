import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  FolderKanban,
  MessageSquare,
  Plus,
  RefreshCw,
} from "lucide-react";
import API from "../../api/api";

interface StatsData {
  blogsTotal: number;
  blogsPublished: number;
  blogsDrafts: number;
  categoriesTotal: number;
  enquiriesTotal: number;
  enquiriesNew: number;
}

interface RecentBlog {
  _id: string;
  title: string;
  category: string;
  status: string;
  views?: number;
  createdAt: string;
}

interface RecentEnquiry {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<StatsData>({
    blogsTotal: 0,
    blogsPublished: 0,
    blogsDrafts: 0,
    categoriesTotal: 0,
    enquiriesTotal: 0,
    enquiriesNew: 0,
  });
  const [recentBlogs, setRecentBlogs] = useState<RecentBlog[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<RecentEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      API.get("/blogs/stats"),
      API.get("/categories/stats"),
      API.get("/contact/stats"),
      API.get("/blogs?limit=5"),
      API.get("/contact?limit=5"),
    ]);

    const [
      blogStatsRes,
      categoryStatsRes,
      enquiryStatsRes,
      blogsRes,
      enquiriesRes,
    ] = results;

    const failedCount = results.filter((r) => r.status === "rejected").length;

    setStats({
      blogsTotal:
        blogStatsRes.status === "fulfilled"
          ? blogStatsRes.value.data?.data?.total || 0
          : 0,
      blogsPublished:
        blogStatsRes.status === "fulfilled"
          ? blogStatsRes.value.data?.data?.published || 0
          : 0,
      blogsDrafts:
        blogStatsRes.status === "fulfilled"
          ? blogStatsRes.value.data?.data?.drafts || 0
          : 0,
      categoriesTotal:
        categoryStatsRes.status === "fulfilled"
          ? categoryStatsRes.value.data?.data?.total || 0
          : 0,
      enquiriesTotal:
        enquiryStatsRes.status === "fulfilled"
          ? enquiryStatsRes.value.data?.data?.total || 0
          : 0,
      enquiriesNew:
        enquiryStatsRes.status === "fulfilled"
          ? enquiryStatsRes.value.data?.data?.new || 0
          : 0,
    });

    if (blogsRes.status === "fulfilled") {
      setRecentBlogs(blogsRes.value.data?.data || []);
    }
    if (enquiriesRes.status === "fulfilled") {
      setRecentEnquiries(enquiriesRes.value.data?.data || []);
    }

    if (failedCount === results.length) {
      setError("Unable to reach the backend API. Please verify the server is running.");
    } else if (failedCount > 0) {
      setError("Some metrics could not be loaded right now. Click Refresh to retry.");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    {
      label: "Total Blog Posts",
      value: stats.blogsTotal,
      sub: `${stats.blogsDrafts} drafts`,
      badge: `${stats.blogsTotal} Articles`,
      icon: FileText,
      to: "/blog/manage",
      topBorder: "border-t-blue-500",
      iconWrap: "bg-blue-50 text-blue-600 ring-blue-100",
      badgeClass: "bg-blue-50 text-blue-700",
      valueClass: "text-blue-700",
    },
    {
      label: "Published Blogs",
      value: stats.blogsPublished,
      sub: "Live on website",
      badge: "Published",
      icon: CheckCircle2,
      to: "/blog/manage",
      topBorder: "border-t-emerald-500",
      iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-100",
      badgeClass: "bg-emerald-50 text-emerald-700",
      valueClass: "text-emerald-700",
    },
    {
      label: "Categories",
      value: stats.categoriesTotal,
      sub: "Organized blog topics",
      badge: "Active",
      icon: FolderKanban,
      to: "/create-category",
      topBorder: "border-t-indigo-500",
      iconWrap: "bg-indigo-50 text-indigo-600 ring-indigo-100",
      badgeClass: "bg-indigo-50 text-indigo-700",
      valueClass: "text-indigo-700",
    },
    {
      label: "Total Enquiries",
      value: stats.enquiriesTotal,
      sub: `${stats.enquiriesNew} new unread`,
      badge: stats.enquiriesNew > 0 ? `${stats.enquiriesNew} New` : "Inbox",
      icon: MessageSquare,
      to: "/enquiries",
      topBorder: "border-t-orange-500",
      iconWrap: "bg-orange-50 text-orange-600 ring-orange-100",
      badgeClass: "bg-orange-50 text-orange-700",
      valueClass: "text-orange-600",
    },
  ];

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Dashboard Overview
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Live metrics and recent activity from your Creovate database.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            to="/blog/add"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold shadow-sm hover:from-orange-600 hover:to-orange-700 transition-all"
          >
            <Plus className="w-4 h-4" />
            New Blog Post
          </Link>
          <Link
            to="/enquiries"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            View Enquiries
          </Link>
        </div>
      </div>

      {/* Warning / Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Colorful KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {cards.map(
          ({
            label,
            value,
            sub,
            badge,
            icon: Icon,
            to,
            topBorder,
            iconWrap,
            badgeClass,
            valueClass,
          }) => (
            <Link
              key={label}
              to={to}
              className={`group bg-white border border-slate-200 border-t-4 ${topBorder} rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  {label}
                </span>
                <span
                  className={`w-10 h-10 rounded-xl ring-1 ${iconWrap} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div>
                  {loading ? (
                    <div className="h-9 w-16 bg-slate-100 rounded animate-pulse mb-1" />
                  ) : (
                    <p className={`text-3xl font-extrabold ${valueClass}`}>
                      {value}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 mt-1">{sub}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${badgeClass} whitespace-nowrap`}
                >
                  {badge}
                </span>
              </div>
            </Link>
          )
        )}
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="px-5 py-4 bg-orange-50/60 border-b border-orange-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-orange-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Recent Enquiries
              </h3>
            </div>
            <Link
              to="/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-6 text-sm text-slate-500">Loading...</div>
            ) : recentEnquiries.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No enquiries received yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Sender</th>
                    <th className="px-5 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentEnquiries.map((item) => (
                    <tr key={item._id} className="hover:bg-orange-50/30">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate max-w-[200px]">
                          {item.email}
                        </p>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                            item.status === "new"
                              ? "bg-orange-100 text-orange-700"
                              : item.status === "replied"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-500 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Recent Blog Posts */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="px-5 py-4 bg-blue-50/60 border-b border-blue-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Recent Blog Posts
              </h3>
            </div>
            <Link
              to="/blog/manage"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              Manage
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-6 text-sm text-slate-500">Loading...</div>
            ) : recentBlogs.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No blog posts created yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Title</th>
                    <th className="px-5 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 font-semibold">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentBlogs.map((blog) => (
                    <tr key={blog._id} className="hover:bg-blue-50/30">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-slate-900 truncate max-w-[220px]">
                          {blog.title}
                        </p>
                        <p className="text-xs text-slate-500">{blog.category}</p>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                            blog.status === "published"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {blog.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs font-semibold text-slate-700">
                        {blog.views ?? 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
