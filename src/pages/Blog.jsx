import React, { useState, useEffect } from "react";
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaUser,
  FaCalendar,
  FaEye,
  FaEyeSlash,
  FaHeart,
  FaComment,
  FaShare,
  FaCat,
  FaRegHeart,
  FaRegComment,
  FaRegShareSquare,
  FaSearch,
  FaUsers,
  FaPaw,
  FaTag,
} from "react-icons/fa";

// Mock data - replace with actual API data
const mockPosts = [
  {
    id: 1,
    title: "Understanding Your Cat's Behavior",
    content:
      "Cats have unique behaviors that can tell us a lot about their mood and health. Did you know that when your cat slowly blinks at you, it's actually a sign of trust and affection? This is called a 'cat kiss' and it means they feel safe and comfortable around you.",
    author: "Sarah Johnson",
    date: "2 hours ago",
    category: "Behavior",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600",
    published: true,
    views: 1247,
    likes: 42,
    comments: 8,
    shares: 3,
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    liked: false,
  },
  {
    id: 2,
    title: "Best Nutrition for Senior Cats",
    content:
      "As cats age, their nutritional needs change significantly. Senior cats require more protein to maintain muscle mass, fewer calories to prevent obesity, and specific nutrients to support joint health and kidney function.",
    author: "Mike Chen",
    date: "5 hours ago",
    category: "Health",
    image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=600",
    published: true,
    views: 892,
    likes: 31,
    comments: 5,
    shares: 2,
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    liked: true,
  },
  {
    id: 3,
    title: "Creating the Perfect Cat Environment",
    content:
      "Learn how to set up your home to keep your feline friend happy and stimulated. Cats need vertical space, hiding spots, scratching posts, and interactive toys to thrive in an indoor environment.",
    author: "Emma Rodriguez",
    date: "1 day ago",
    category: "Care",
    image: "https://images.unsplash.com/photo-1533738699159-d0c68059bb61?w=600",
    published: false,
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    authorAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    liked: false,
  },
];

// Community stats
const communityStats = {
  members: 1247,
  posts: 342,
  dailyActive: 89,
};

// Category colors using the primary color palette
const categoryColors = {
  Behavior:
    "bg-primary bg-opacity-20 text-darkText border border-primary border-opacity-30",
  Health:
    "bg-primary bg-opacity-20 text-darkText border border-primary border-opacity-30",
  Care: "bg-primary bg-opacity-20 text-darkText border border-primary border-opacity-30",
  Nutrition:
    "bg-primary bg-opacity-20 text-darkText border border-primary border-opacity-30",
};

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [isAdmin, setIsAdmin] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "Behavior",
    image: "",
  });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Simulate API call
  useEffect(() => {
    setPosts(mockPosts);
  }, []);

  const handleAddPost = (e) => {
    e.preventDefault();
    const post = {
      id: posts.length + 1,
      ...newPost,
      author: "Admin User",
      date: "Just now",
      published: true,
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      authorAvatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      liked: false,
    };
    setPosts([post, ...posts]);
    setNewPost({ title: "", content: "", category: "Behavior", image: "" });
    setShowAddForm(false);
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setNewPost({
      title: post.title,
      content: post.content,
      category: post.category,
      image: post.image,
    });
    setShowAddForm(true);
  };

  const handleUpdatePost = (e) => {
    e.preventDefault();
    setPosts(
      posts.map((post) =>
        post.id === editingPost.id ? { ...post, ...newPost } : post
      )
    );
    setEditingPost(null);
    setNewPost({ title: "", content: "", category: "Behavior", image: "" });
    setShowAddForm(false);
  };

  const handleDeletePost = (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((post) => post.id !== postId));
    }
  };

  const togglePublish = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, published: !post.published } : post
      )
    );
  };

  const handleLike = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
              liked: !post.liked,
            }
          : post
      )
    );
  };

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-lightBg mt-20">
      {/* Header */}
      <header className="bg-lightBg border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <FaCat className="text-3xl text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-darkText">
                  Cat Community
                </h1>
                <p className="text-grayText text-sm">
                  Share stories and connect with fellow cat lovers
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-grayText" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Admin Controls */}
            {isAdmin && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-darkText">
                      Admin Panel
                    </h2>
                    <p className="text-grayText text-sm mt-1">
                      Manage your community posts
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setShowAddForm(!showAddForm);
                      setEditingPost(null);
                      setNewPost({
                        title: "",
                        content: "",
                        category: "Behavior",
                        image: "",
                      });
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-lightText rounded-lg hover:bg-primaryHover transition-colors text-sm"
                  >
                    <FaPlus className="text-xs" />
                    {showAddForm ? "Cancel" : "New Post"}
                  </button>
                </div>

                {/* Add/Edit Form */}
                {showAddForm && (
                  <form
                    onSubmit={editingPost ? handleUpdatePost : handleAddPost}
                    className="mt-6 space-y-4 p-6 bg-lightBg rounded-lg border border-gray-200"
                  >
                    <h3 className="font-bold text-darkText text-lg">
                      {editingPost ? "Edit Post" : "Create New Post"}
                    </h3>

                    <div>
                      <input
                        type="text"
                        value={newPost.title}
                        onChange={(e) =>
                          setNewPost({ ...newPost, title: e.target.value })
                        }
                        placeholder="Post title..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white"
                        required
                      />
                    </div>

                    <div>
                      <textarea
                        rows="4"
                        value={newPost.content}
                        onChange={(e) =>
                          setNewPost({ ...newPost, content: e.target.value })
                        }
                        placeholder="Share your thoughts..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white resize-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <select
                        value={newPost.category}
                        onChange={(e) =>
                          setNewPost({ ...newPost, category: e.target.value })
                        }
                        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm"
                      >
                        <option value="Behavior">Behavior</option>
                        <option value="Health">Health</option>
                        <option value="Care">Care</option>
                        <option value="Nutrition">Nutrition</option>
                      </select>
                      <input
                        type="url"
                        value={newPost.image}
                        onChange={(e) =>
                          setNewPost({ ...newPost, image: e.target.value })
                        }
                        placeholder="Image URL"
                        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-sm"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-primary text-lightText rounded-lg hover:bg-primaryHover transition-colors font-medium"
                      >
                        {editingPost ? "Update Post" : "Publish Post"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false);
                          setEditingPost(null);
                        }}
                        className="flex-1 py-3 border border-gray-300 text-grayText rounded-lg hover:bg-gray-50 transition-colors font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Category Filters */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeCategory === "All"
                      ? "bg-primary text-lightText"
                      : "bg-lightBg text-grayText hover:bg-primaryHover hover:text-lightText"
                  }`}
                >
                  All Posts
                </button>
                {["Behavior", "Health", "Care", "Nutrition"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      activeCategory === category
                        ? "bg-primary text-lightText"
                        : "bg-lightBg text-grayText hover:bg-primaryHover hover:text-lightText"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className={`bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm transition-shadow hover:shadow-md ${
                    !post.published ? "opacity-70" : ""
                  }`}
                >
                  {/* Post Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-bold text-darkText">
                            {post.author}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-grayText">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span
                              className={`px-2 py-1 rounded text-xs ${categoryColors[post.category]}`}
                            >
                              {post.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {isAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => togglePublish(post.id)}
                            className={`p-2 rounded-full transition-colors ${
                              post.published
                                ? "text-green-600 hover:bg-green-50"
                                : "text-grayText hover:bg-gray-100"
                            }`}
                            title={post.published ? "Published" : "Draft"}
                          >
                            {post.published ? (
                              <FaEye size={14} />
                            ) : (
                              <FaEyeSlash size={14} />
                            )}
                          </button>
                          <button
                            onClick={() => handleEditPost(post)}
                            className="p-2 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
                            title="Edit"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => handleDeletePost(post.id)}
                            className="p-2 text-red-600 rounded-full hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Post Content */}
                    <div className="mt-4">
                      <p className="text-darkText leading-relaxed whitespace-pre-line">
                        {post.content}
                      </p>
                    </div>
                  </div>

                  {/* Post Image */}
                  {post.image && (
                    <div className="w-full px-6">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Post Stats */}
                  <div className="px-6 pt-4 pb-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-grayText">
                      <div className="flex items-center gap-1.5">
                        <FaHeart className="text-red-500" />
                        <span>{post.likes} likes</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaComment className="text-blue-500" />
                        <span>{post.comments} comments</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaShare className="text-green-500" />
                        <span>{post.shares} shares</span>
                      </div>
                      <div className="flex items-center gap-1.5 ml-auto">
                        <FaEye className="text-grayText" />
                        <span>{post.views} views</span>
                      </div>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="px-6 py-3 border-t border-gray-100">
                    <div className="flex justify-between">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                          post.liked
                            ? "text-red-600 bg-red-50"
                            : "text-grayText hover:bg-gray-100"
                        }`}
                      >
                        {post.liked ? (
                          <FaHeart className="text-red-500" />
                        ) : (
                          <FaRegHeart />
                        )}
                        <span className="font-medium">Like</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 text-grayText hover:bg-gray-100 rounded-lg transition-colors">
                        <FaRegComment />
                        <span className="font-medium">Comment</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 text-grayText hover:bg-gray-100 rounded-lg transition-colors">
                        <FaRegShareSquare />
                        <span className="font-medium">Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                <div className="text-6xl mb-4">🐱</div>
                <h3 className="text-xl font-bold text-darkText mb-3">
                  No Posts Yet
                </h3>
                <p className="text-grayText mb-8 max-w-md mx-auto">
                  Be the first to share a story about our feline friends!
                </p>
                {isAdmin && (
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="px-6 py-3 bg-primary text-lightText rounded-lg hover:bg-primaryHover transition-colors font-medium"
                  >
                    Create First Post
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {/* Community Stats */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-darkText text-lg mb-4 flex items-center gap-2">
                <FaUsers className="text-primary" />
                Community Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-lightBg rounded-lg">
                  <span className="text-grayText">Total Members</span>
                  <span className="font-bold text-darkText">
                    {communityStats.members}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-lightBg rounded-lg">
                  <span className="text-grayText">Total Posts</span>
                  <span className="font-bold text-darkText">
                    {communityStats.posts}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-lightBg rounded-lg">
                  <span className="text-grayText">Active Today</span>
                  <span className="font-bold text-darkText">
                    {communityStats.dailyActive}
                  </span>
                </div>
              </div>
            </div>

            {/* Popular Categories */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-darkText text-lg mb-4 flex items-center gap-2">
                <FaTag className="text-primary" />
                Categories
              </h3>
              <div className="space-y-2">
                {["Behavior", "Health", "Care", "Nutrition"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className="flex justify-between items-center w-full p-3 rounded-lg hover:bg-lightBg transition-colors text-left"
                  >
                    <span className="text-darkText">{category}</span>
                    <span className="text-grayText text-sm bg-gray-100 px-2 py-1 rounded">
                      {posts.filter((p) => p.category === category).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Tip */}
            <div className="bg-primary bg-opacity-10 rounded-lg border border-primary border-opacity-20 p-6">
              <h3 className="font-bold text-darkText text-lg mb-3 flex items-center gap-2">
                <FaCat className="text-primary" />
                Did You Know?
              </h3>
              <p className="text-darkText text-sm">
                Cats have a special reflective layer behind their retinas called
                the tapetum lucidum, which helps them see in low light
                conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
