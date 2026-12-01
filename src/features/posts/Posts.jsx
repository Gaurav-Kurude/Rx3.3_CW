import { useSelector, useDispatch } from "react-redux";
import { fetchPosts, likeButtonPressed } from "./postSlice";
import { useEffect } from "react";

const Posts = () => {
  const dispatch = useDispatch();
  const { posts, status, error } = useSelector((state) => {
    console.log(state);
    return state.posts;
  });

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <>
      {status === "loading" && <p>Loading...</p>}
      {error && <p>error</p>}
      <div>
        {Array.isArray(posts) &&
          posts.map((post) => (
            <div key={post.postId}>
              <p>{post.caption}</p>
              <button onClick={() => dispatch(likeButtonPressed(post.postId))}>
                {post.likes} Likes
              </button>
            </div>
          ))}
      </div>
    </>
  );
};

export default Posts;
