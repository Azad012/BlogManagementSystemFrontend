import { Link } from "react-router-dom";
import { useState } from "react";
import { FaHeart, FaRegHeart, FaCommentDots } from "react-icons/fa";
import { likePost } from "../services/postService";
import { useAuth } from "../context/AuthContext";

const PostCard = ({ post }) => {
  const { isAuthenticated } = useAuth();
  const [likes, setLikes] = useState(post.likeCount || 0);
  const [liked, setLiked] = useState(post.liked || false);

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert("Login required");
      return;
    }

    try {
      await likePost(post.id);
      setLiked(!liked);
      setLikes((prev) => (liked ? prev - 1 : prev + 1));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-5 flex flex-col border">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <Link
          to={`/users/${post.authorName}`}
          className="flex items-center gap-3"
        >
          <img
            src={post.profileImage || "/avatar.jpg"}
            alt="profile"
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div>
            <p className="font-semibold text-sm text-gray-800">
              {post.authorName}
            </p>
            <p className="text-xs text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </Link>
      </div>

      {/* TITLE */}
      <h2 className="text-lg font-bold text-gray-900 mt-4 line-clamp-2">
        {post.title}
      </h2>

      {/* CONTENT */}
      <p className="text-gray-600 text-sm mt-2 line-clamp-3 flex-grow">
        {post.content}
      </p>

      {/* FOOTER */}
      <div className="flex items-center justify-between pt-4 mt-4 border-t">

        <div className="flex gap-6">
          {/* LIKE */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-1 text-sm transition ${
              liked
                ? "text-red-600"
                : "text-gray-600 hover:text-red-500"
            }`}
          >
            {liked ? <FaHeart /> : <FaRegHeart />}
            <span>{post.likeCount}</span>
          </button>

          {/* COMMENT */}
          <Link
            to={`/posts/${post.id}`}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition"
          >
            <FaCommentDots />
            <span>{post.commentCount || 0}</span>
          </Link>
        </div>

        {/* READ MORE */}
        <Link
          to={`/posts/${post.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
