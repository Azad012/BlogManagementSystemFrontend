import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaCommentDots, FaHeart, FaRegHeart } from "react-icons/fa";
import { getPostById, likePost } from "../services/postService";
import {
  getCommentsByPost,
  addComment,
  deleteComment,
  updateComment,
} from "../services/commentService";
import { useAuth } from "../context/AuthContext";

const PostDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState({ text: "" });
  const [editingId, setEditingId] = useState(null);
  const [showComments, setShowComments] = useState(false);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  // Load post
  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await getPostById(id);
        const data = res.data?.data || res.data;
        setPost(data);
        setLikes(data.likeCount || 0);
      } catch (error) {
        console.error(error);
      }
    };
    loadPost();
  }, [id]);

  // Load comments
  const loadComments = async () => {
    try {
      const res = await getCommentsByPost(id);
      setComments(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (showComments) loadComments();
  }, [showComments]);

  const handleLike = async () => {
    if (!isAuthenticated) return alert("Login required");
    await likePost(id);
    setLiked(!liked);
    setLikes((p) => (liked ? p - 1 : p + 1));
  };

  const handleChange = (e) => {
    setCommentText({ ...commentText, [e.target.name]: e.target.value });
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.text.trim()) return;

    try {
      if (editingId) {
        await updateComment(editingId, commentText);
      } else {
        await addComment(id, commentText);
        setPost((p) => ({ ...p, commentCount: p.commentCount + 1 }));
      }

      setCommentText({ text: "" });
      setEditingId(null);
      loadComments();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (commentId) => {
    if (!confirm("Delete comment?")) return;

    try {
      await deleteComment(commentId);
      setPost((p) => ({ ...p, commentCount: p.commentCount - 1 }));
      loadComments();
    } catch (error) {
      console.error(error);
    }
  };

  if (!post) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow p-5">
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <p className="mt-3">{post.content}</p>

        <div className="flex gap-4 mt-4">
          <button onClick={handleLike} className="flex gap-1 items-center">
            {liked ? <FaHeart /> : <FaRegHeart />} {likes}
          </button>

          <button
            onClick={() => setShowComments((p) => !p)}
            className="flex items-center gap-1"
          >
            <FaCommentDots />
            {post.commentCount}
          </button>
        </div>
      </div>

      {showComments && (
        <div className="bg-white rounded-xl shadow p-5 space-y-4">
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                name="text"
                value={commentText.text}
                onChange={handleChange}
                placeholder="Enter comment..."
                className="w-full border rounded px-3 py-2"
              />
              <button className="bg-blue-600 text-white px-4 rounded">
                {editingId ? "Update" : "Post"}
              </button>
            </form>
          ) : (
            <p>Login to comment</p>
          )}

          {comments.map((c) => (
            <div key={c.id} className="border p-3 rounded">
              <p className="font-semibold">{c.authorName}</p>
              <p>{c.text}</p>

              {user?.username === c.authorName && (
                <div className="flex gap-3 text-sm mt-2">
                  <button
                    onClick={() => {
                      setEditingId(c.id);
                      setCommentText({ text: c.content });
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostDetails;
