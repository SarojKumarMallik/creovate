import React, { useState, ChangeEvent, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Calendar, 
  User, 
  Tag,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
  AlertCircle,
  Loader,
  CheckCircle,
  XCircle
} from "lucide-react";

// Types
interface BlogFormData {
  id?: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  metaTitle: string;
  metaKeywords: string;
  metaDescription: string;
  metaSchema?: string;
  tags: string[];
  status: "draft" | "published";
  createdAt?: string;
  image?: string;
  views?: number;
  _id?: string;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  status?: string;
  createdAt?: string;
}

interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const BASE_URL = import.meta.env.VITE_BASE_URL || (import.meta.env.VITE_API_URL?.startsWith('http') ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '') : '');

interface CreateblogProps {
  mode?: "add" | "manage" | "edit";
}

const Createblog: React.FC<CreateblogProps> = ({ mode = "manage" }) => {
  const navigate = useNavigate();
  const { id: routeBlogId } = useParams<{ id: string }>();
  const [blogs, setBlogs] = useState<BlogFormData[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState<boolean>(false);
  const [formData, setFormData] = useState<BlogFormData>({
    title: "",
    slug: "",
    category: "",
    content: "",
    metaTitle: "",
    metaKeywords: "",
    metaDescription: "",
    metaSchema: "",
    tags: [],
    status: "draft",
  });
  const [tagInput, setTagInput] = useState<string>("");

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(mode === "add");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({});
  
  const blogsPerPage = 5;
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);

  // Sync view when switching between Add Post, Edit Post, and Manage Posts routes
  useEffect(() => {
    if (mode === "add") {
      setShowForm(true);
      setIsEditing(false);
      setEditingId(null);
      setFormData({
        title: "",
        slug: "",
        category: "",
        content: "",
        metaTitle: "",
        metaKeywords: "",
        metaDescription: "",
        metaSchema: "",
        tags: [],
        status: "draft",
      });
      setTagInput("");
      setImage(null);
      setImagePreview(null);
    } else if (mode === "edit" && routeBlogId) {
      setShowForm(true);
      (async () => {
        try {
          const response = await fetch(`${API_URL}/blogs/${routeBlogId}`, {
            credentials: "include",
          });
          const result: ApiResponse = await response.json();
          if (result.success && result.data) {
            const blogData = result.data;
            setFormData({
              id: blogData._id,
              _id: blogData._id,
              title: blogData.title,
              slug: blogData.slug,
              category: blogData.category,
              content: blogData.content,
              metaTitle: blogData.metaTitle || "",
              metaKeywords: blogData.metaKeywords || "",
              metaDescription: blogData.metaDescription || "",
              metaSchema: blogData.metaSchema || "",
              tags: Array.isArray(blogData.tags) ? blogData.tags : [],
              status: blogData.status,
              image: blogData.image,
            });
            setTagInput("");
            setEditingId(blogData._id);
            setIsEditing(true);
            setImage(null);
            setImagePreview(blogData.image ? getImageUrl(blogData.image) : null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            showNotification("error", result.message || "Failed to load blog post");
            navigate("/blog/manage");
          }
        } catch {
          showNotification("error", "Failed to load blog post");
          navigate("/blog/manage");
        }
      })();
    } else {
      setShowForm(false);
      setIsEditing(false);
      setEditingId(null);
    }
  }, [mode, routeBlogId]);

  // Helper function to get image URL
  const getImageUrl = (imagePath: string | undefined) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    const cleanPath = imagePath.startsWith('/') ? imagePath.substring(1) : imagePath;
    return `${BASE_URL}/${cleanPath}`;
  };

  // Quill editor modules configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ font: [] }],
      [{ size: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      [{ list: "ordered" }, { list: "bullet" }, { list: "check" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["blockquote", "code-block"],
      ["link", "image", "video"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "script",
    "list",
    "bullet",
    "check",
    "indent",
    "align",
    "blockquote",
    "code-block",
    "link",
    "image",
    "video",
  ];

  // Fetch categories from API
  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const response = await fetch(`${API_URL}/categories?limit=100`);
      const result: ApiResponse = await response.json();

      if (result.success) {
        setCategories(result.data || []);
      } else {
        console.error('Failed to fetch categories:', result.message);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Fetch blogs from API
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: blogsPerPage.toString(),
        search: searchTerm,
        status: filterStatus,
      });

      const response = await fetch(`${API_URL}/blogs?${params}`);
      const result: ApiResponse = await response.json();

      if (result.success) {
        const mappedData = result.data?.map((item: any) => ({
          ...item,
          id: item._id,
        })) || [];
        
        setBlogs(mappedData);
        setTotalPages(result.pagination?.totalPages || 1);
        setTotalItems(result.pagination?.totalItems || 0);
        setImageErrors({});
      } else {
        showNotification('error', result.message || 'Failed to fetch blogs');
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
      showNotification('error', 'Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
    fetchCategories();
  }, [currentPage, searchTerm, filterStatus]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "title") {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, "")
        .replace(/\s+/g, "-")
        .substring(0, 60);
      
      setFormData((prev) => ({
        ...prev,
        title: value,
        slug: slug,
        metaTitle: value.length > 0 ? value : "",
      }));
    }
  };

  const handleContentChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      content: value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        showNotification('error', 'Please upload a valid image (JPEG, PNG, GIF, or WebP)');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        showNotification('error', 'Image size should be less than 5MB');
        return;
      }

      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTag = () => {
    const clean = tagInput.trim();
    if (!clean) return;
    setFormData((prev) => {
      const exists = prev.tags.some(
        (t) => t.toLowerCase() === clean.toLowerCase()
      );
      if (exists) return prev;
      return { ...prev, tags: [...prev.tags, clean] };
    });
    setTagInput("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove),
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      slug: "",
      category: "",
      content: "",
      metaTitle: "",
      metaKeywords: "",
      metaDescription: "",
      metaSchema: "",
      tags: [],
      status: "draft",
    });
    setTagInput("");
    setImage(null);
    setImagePreview(null);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleEdit = (blog: BlogFormData) => {
    const blogId = blog._id || blog.id;
    if (!blogId) {
      showNotification('error', 'Invalid blog ID');
      return;
    }
    navigate(`/blog/edit/${blogId}`);
  };

  const handleDelete = (id: string) => {
    if (!id) {
      showNotification('error', 'Invalid blog ID');
      return;
    }
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (deleteId) {
      try {
        const response = await fetch(`${API_URL}/blogs/${deleteId}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        const result: ApiResponse = await response.json();

        if (result.success) {
          showNotification('success', 'Blog deleted successfully');
          fetchBlogs();
        } else {
          showNotification('error', result.message || 'Failed to delete blog');
        }
      } catch (error) {
        console.error('Error deleting blog:', error);
        showNotification('error', 'Failed to delete blog');
      } finally {
        setShowDeleteModal(false);
        setDeleteId(null);
      }
    }
  };

  const handleSubmit = async (status: "draft" | "published") => {
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('content', formData.content);
      formDataToSend.append('metaTitle', formData.metaTitle);
      formDataToSend.append('metaKeywords', formData.metaKeywords);
      formDataToSend.append('metaDescription', formData.metaDescription);
      formDataToSend.append('metaSchema', formData.metaSchema || '');
      formDataToSend.append('tags', JSON.stringify(formData.tags || []));
      formDataToSend.append('status', status);

      if (image) {
        formDataToSend.append('image', image);
      }

      let url = `${API_URL}/blogs`;
      let method = 'POST';

      if (isEditing && editingId) {
        url = `${API_URL}/blogs/${editingId}`;
        method = 'PUT';
      }

      const response = await fetch(url, {
        method,
        credentials: 'include',
        body: formDataToSend,
      });

      const result: ApiResponse = await response.json();

      if (result.success) {
        showNotification('success', result.message || (isEditing ? 'Blog updated successfully' : 'Blog created successfully'));
        resetForm();
        setShowForm(false);
        fetchBlogs();
        navigate('/blog/manage');
      } else {
        showNotification('error', result.message || 'Failed to save blog');
      }
    } catch (error) {
      console.error('Error saving blog:', error);
      showNotification('error', 'Failed to save blog. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageError = (blogId: string) => {
    setImageErrors(prev => ({ ...prev, [blogId]: true }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center gap-3 ${
          notification.type === 'success' ? 'bg-green-100 border border-green-500 text-green-700' : 'bg-red-100 border border-red-500 text-red-700'
        }`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-4">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-50 via-white to-orange-50/40">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold text-slate-900">
                  {showForm ? (isEditing ? "Edit Blog Post" : "Add New Blog Post") : "Manage Blog Posts"}
                </h1>
                {!showForm && (
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
                    {totalItems} Total
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {showForm
                  ? "Write, optimize SEO metadata, and publish directly to your website."
                  : "Search, filter, edit, and manage all published and draft articles."}
              </p>
            </div>
            {!showForm && (
              <button
                type="button"
                onClick={() => navigate("/blog/add")}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-semibold shadow-md shadow-orange-500/20 transition-all shrink-0"
              >
                <Plus size={18} />
                Add New Post
              </button>
            )}
          </div>

          {/* Search and Filter */}
          {!showForm && (
            <div className="px-6 py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between border-b border-slate-200 bg-white">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by title, category, or content..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15 outline-none transition"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(["all", "published", "draft"] as const).map((st) => {
                  const active = filterStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setFilterStatus(st);
                        setCurrentPage(1);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all border ${
                        active
                          ? st === "published"
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                            : st === "draft"
                              ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                              : "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {st === "all" ? "All Posts" : st}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Blog List */}
          {!showForm && (
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <Loader className="animate-spin text-orange-500" size={34} />
                  <p className="text-sm text-slate-500">Loading blog posts...</p>
                </div>
              ) : blogs.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
                    <Filter size={24} />
                  </div>
                  <div className="text-slate-900 font-semibold text-base">No blog posts found</div>
                  <p className="text-slate-500 text-sm mt-1 mb-5">
                    Try adjusting your search or create your first article.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate("/blog/add")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold hover:from-orange-600 hover:to-orange-700"
                  >
                    <Plus size={16} />
                    Add New Post
                  </button>
                </div>
              ) : (
                <>
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Article</th>
                        <th className="px-6 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Views</th>
                        <th className="px-6 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Published Date</th>
                        <th className="px-6 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {blogs.map((blog) => {
                        const blogId = blog._id || blog.id;
                        const imageUrl = getImageUrl(blog.image);
                        const hasImageError = imageErrors[blogId || ''];

                        return (
                          <tr key={blogId} className="hover:bg-orange-50/30 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3.5">
                                {imageUrl && !hasImageError ? (
                                  <img
                                    src={imageUrl}
                                    alt={blog.title}
                                    className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0 shadow-sm"
                                    onError={() => handleImageError(blogId || '')}
                                  />
                                ) : (
                                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center shrink-0">
                                    <span className="text-slate-400 text-[11px] font-semibold">No img</span>
                                  </div>
                                )}
                                <div className="min-w-0 max-w-sm">
                                  <div className="font-semibold text-slate-900 text-sm line-clamp-1">
                                    {blog.title}
                                  </div>
                                  <div className="text-xs text-slate-500 font-mono truncate mt-0.5">
                                    /blog/{blog.slug}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                                {blog.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full font-semibold ${
                                  blog.status === 'published'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    blog.status === 'published' ? 'bg-emerald-500' : 'bg-amber-500'
                                  }`}
                                />
                                {blog.status.charAt(0).toUpperCase() + blog.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                                <Eye size={13} className="text-slate-400" />
                                {blog.views || 0}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                                <Calendar size={13} className="text-slate-400" />
                                {blog.createdAt
                                  ? new Date(blog.createdAt).toLocaleDateString('en-IN', {
                                      day: '2-digit',
                                      month: 'short',
                                      year: 'numeric',
                                    })
                                  : '-'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEdit(blog)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100 rounded-lg transition"
                                  title="Edit blog"
                                >
                                  <Edit size={14} />
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(blogId || '')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 border border-red-100 hover:bg-red-100 rounded-lg transition"
                                  title="Delete blog"
                                >
                                  <Trash2 size={14} />
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="px-6 py-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between border-t border-slate-200 bg-slate-50/60">
                      <div className="text-xs font-medium text-slate-500">
                        Showing {Math.min((currentPage - 1) * blogsPerPage + 1, totalItems)} to{" "}
                        {Math.min(currentPage * blogsPerPage, totalItems)} of {totalItems} posts
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        {[...Array(totalPages)].map((_, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setCurrentPage(index + 1)}
                            className={`w-8 h-8 rounded-lg text-xs font-bold transition ${
                              currentPage === index + 1
                                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-sm'
                                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {index + 1}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Create/Edit Form */}
          {showForm && (
            <div className="p-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Blog Title */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Blog Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter blog title"
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                      required
                    />
                  </div>

                  {/* Slug */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Blog Slug
                    </label>
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 bg-gray-100"
                      placeholder="auto-generated-from-title"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      URL: /blog/{formData.slug || "your-blog-slug"}
                    </p>
                  </div>

                  {/* Content - Rich Text Editor */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Blog Content <span className="text-red-500">*</span>
                    </label>
                    <div className="border rounded-lg overflow-hidden">
                      <ReactQuill
                        theme="snow"
                        value={formData.content}
                        onChange={handleContentChange}
                        modules={modules}
                        formats={formats}
                        placeholder="Write your blog content here..."
                        className="h-[400px]"
                      />
                    </div>
                  </div>

                  {/* SEO Settings */}
                  <div className="border rounded-lg p-5 bg-gray-50 mt-16">
                    <h2 className="font-bold text-lg mb-4 text-gray-800">
                      SEO Settings
                    </h2>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Meta Title
                      </label>
                      <input
                        type="text"
                        name="metaTitle"
                        value={formData.metaTitle}
                        onChange={handleChange}
                        placeholder="Enter meta title"
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {formData.metaTitle.length}/60 characters
                      </p>
                    </div>

                    {/* Tags Input with Add Button */}
                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Tags
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddTag();
                            }
                          }}
                          placeholder="Enter a tag (e.g. Web Development, SEO)"
                          className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition text-sm"
                        />
                        <button
                          type="button"
                          onClick={handleAddTag}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-semibold shadow-sm transition shrink-0"
                        >
                          <Plus size={16} />
                          Add
                        </button>
                      </div>

                      {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {formData.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-xs font-semibold"
                            >
                              <Tag size={12} />
                              {tag}
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(tag)}
                                aria-label={`Remove tag ${tag}`}
                                className="hover:text-red-600 transition-colors"
                              >
                                <X size={13} />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-gray-500 mt-1.5">
                        Type a tag and click Add (or press Enter) to attach it to this blog post.
                      </p>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Meta Keywords
                      </label>
                      <input
                        type="text"
                        name="metaKeywords"
                        value={formData.metaKeywords}
                        onChange={handleChange}
                        placeholder="Enter meta keywords separated by commas"
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Example: technology, business, marketing, web development
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Meta Description
                      </label>
                      <textarea
                        rows={3}
                        name="metaDescription"
                        value={formData.metaDescription}
                        onChange={handleChange}
                        placeholder="Enter meta description"
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {formData.metaDescription.length}/160 characters
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-semibold">
                          Schema Markup (JSON-LD)
                        </label>
                        {formData.metaSchema?.trim() && (() => {
                          try {
                            JSON.parse(formData.metaSchema);
                            return (
                              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                                Valid JSON
                              </span>
                            );
                          } catch {
                            return (
                              <span className="text-[11px] font-semibold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">
                                Invalid JSON
                              </span>
                            );
                          }
                        })()}
                      </div>
                      <textarea
                        rows={6}
                        name="metaSchema"
                        value={formData.metaSchema || ""}
                        onChange={handleChange}
                        placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  "headline": "Your blog title"\n}`}
                        className="w-full border rounded-lg p-3 font-mono text-xs focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Optional custom JSON-LD schema rendered on this blog page for SEO and AI search.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Category */}
                  <div className="bg-gray-50 border rounded-lg p-5">
                    <h3 className="font-semibold mb-4 text-gray-800">Category</h3>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#2563EB] outline-none transition"
                    >
                      <option value="">Select Category</option>
                      {loadingCategories ? (
                        <option value="" disabled>Loading categories...</option>
                      ) : categories.length === 0 ? (
                        <option value="" disabled>No categories available</option>
                      ) : (
                        categories.map((category) => (
                          <option key={category._id} value={category.name}>
                            {category.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  {/* Featured Image */}
                  <div className="bg-gray-50 border rounded-lg p-5">
                    <h3 className="font-semibold mb-4 text-gray-800">
                      Featured Image
                    </h3>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />

                    {imagePreview && (
                      <div className="mt-4 relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="rounded-lg h-48 w-full object-cover"
                          onError={() => {
                            setImagePreview(null);
                            showNotification('error', 'Failed to load image preview');
                          }}
                        />
                        <button
                          onClick={() => {
                            setImage(null);
                            setImagePreview(null);
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Publish Settings */}
                  <div className="bg-gray-50 border rounded-lg p-5">
                    <h3 className="font-semibold mb-4 text-gray-800">Publish Settings</h3>

                    {/* Draft / Published Toggle */}
                    <div className="mb-5 flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl p-3.5">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {formData.status === "published" ? "Published" : "Draft"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formData.status === "published"
                            ? "Visible on the live website"
                            : "Hidden until published"}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={formData.status === "published"}
                        aria-label="Toggle blog publish status"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            status: prev.status === "published" ? "draft" : "published",
                          }))
                        }
                        className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 ${
                          formData.status === "published"
                            ? "bg-emerald-500"
                            : "bg-slate-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                            formData.status === "published"
                              ? "translate-x-7"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="space-y-3 mt-4">
                      <button
                        type="button"
                        onClick={() => handleSubmit(formData.status)}
                        disabled={isSubmitting}
                        className={`w-full text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm ${
                          formData.status === "published"
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                            : "bg-slate-800 hover:bg-slate-900"
                        }`}
                      >
                        {isSubmitting ? <Loader className="animate-spin" size={20} /> : null}
                        {isSubmitting
                          ? formData.status === "published"
                            ? "Publishing..."
                            : "Saving..."
                          : isEditing
                            ? formData.status === "published"
                              ? "Update & Publish"
                              : "Update Draft"
                            : formData.status === "published"
                              ? "Publish Blog"
                              : "Save Blog"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          resetForm();
                          setShowForm(false);
                          navigate('/blog/manage');
                        }}
                        className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>

                  {/* Preview URL */}
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-indigo-900">
                      Preview URL
                    </h4>
                    <p className="text-sm text-indigo-700 break-all">
                      /blog/{formData.slug || "your-blog-slug"}
                    </p>
                  </div>

                  {/* Status Indicator */}
                  <div className="bg-gray-50 border rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-gray-800">
                      Current Status
                    </h4>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium
                      ${formData.status === 'published' ? 'bg-green-100 text-green-700' : 
                        'bg-yellow-100 text-yellow-700'}`}
                    >
                      {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
                    </span>
                    {isEditing && (
                      <p className="text-xs text-gray-500 mt-2">Editing: ID #{editingId}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl animate-fadeIn">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Delete Blog Post
                </h3>
                <p className="text-gray-600 text-sm">
                  Are you sure you want to delete this blog post? This action cannot be undone.
                </p>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Createblog;