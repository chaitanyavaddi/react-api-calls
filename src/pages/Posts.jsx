import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1);

  const POSTS_PER_PAGE = 10;

  const fetchPosts = async () => {
       const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) {
          throw new Error("Failed to fetch")
        }
        const data = await response.json();
        setPosts(data)
  }



  // Call API on page load
  useEffect(() => {
    fetchPosts();
  }, []);

  // Calculate sliced posts
  const startIndex = (page - 1) * POSTS_PER_PAGE
  const stopIndex = startIndex + POSTS_PER_PAGE

  const visiblePosts = posts.slice(startIndex, stopIndex);


  return (
    <>
      <div className="row">
        <div className="col-sm-12 mb-3 mb-sm-0">

          {visiblePosts.map((post) => (
            <div className="card text-start">
              <div className="card-body text-start">
                <li key={post.id} style={{ listStyleType: 'none' }}>

                  <h5 className="card-title">{post.id}. {post.title}</h5>
                  <p className="card-text">{post.body}</p>
                </li>
              </div>
            </div>
          ))}

           <button
          onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <button
          onClick={() => setPage(page + 1)}
          >
            Next
          </button>

        </div>

      </div>
    </>
  )
}

export default Posts;