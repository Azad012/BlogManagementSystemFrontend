import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserProfile } from "../services/userService";

const UserProfile = () => {
  const { authName } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, [authName]);

  const loadProfile = async () => {
    try {
      const res = await getUserProfile(authName);

      console.log(res);


      // If getUserProfile uses Axios:
      setUser(res.data || []);

      // If getUserProfile uses Fetch, replace with:
      // const data = await res.json();
      // setUser(data);

    } catch (err) {
      console.error("Error loading profile:", err);
    }
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto pt-20 px-6 space-y-6">

      {/* PROFILE INFO */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-2xl font-bold">{user.username}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-sm mt-2">Total Posts: {user.totalPosts}</p>
      </div>

      {/* POSTS (READ-ONLY) */}
      <div className="bg-white shadow rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">
          Posts by {user.username}
        </h3>

        {Array.isArray(user.posts) && user.posts.length > 0 ? (
          user.posts.map((post) => (
            <div key={post.id} className="border rounded p-4 mb-4">
              <h4 className="font-semibold">{post.title}</h4>
              <p className="text-gray-600 line-clamp-2">
                {post.content}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No posts available.</p>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
