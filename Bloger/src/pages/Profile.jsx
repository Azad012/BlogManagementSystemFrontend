import { useEffect, useState } from "react";
import { getProfile } from "../services/userService";
import { updatePost, deletePost } from "../services/postService";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user: loggedInUser } = useAuth();

  const [user, setUser] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getProfile();
      setUser(res.data?.data || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (post) => {
    setEditingPost(post.id);
    setForm({ title: post.title, content: post.content });
  };

  const submitEdit = async (postId) => {
    await updatePost(postId, form);
    setEditingPost(null);
    loadProfile();
  };

  const handleDelete = async (postId) => {
    if (!confirm("Delete this post?")) return;
    await deletePost(postId);
    loadProfile();
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto pt-20 px-6 space-y-6">

      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-2xl font-bold">{user.username}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-sm mt-2">Total Posts: {user.totalPosts}</p>
      </div>

      <div className="bg-white shadow rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">My Posts</h3>

        {user.posts.map((post) => (
          <div key={post.id} className="border rounded p-4 mb-4">

            {editingPost === post.id ? (
              <>
                <input
                  className="w-full border p-2 mb-2 rounded"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  className="w-full border p-2 rounded"
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                />

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => submitEdit(post.id)}
                    className="bg-blue-600 text-white px-4 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingPost(null)}
                    className="bg-gray-400 text-white px-4 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4 className="font-semibold">{post.title}</h4>
                <p className="text-gray-600 line-clamp-2">
                  {post.content}
                </p>

                {loggedInUser?.username === user.username && (
                  <div className="flex gap-4 mt-3 text-sm">
                    <button
                      onClick={() => startEdit(post)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
