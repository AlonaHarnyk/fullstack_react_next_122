import { fetchSinglePost } from "@/lib/posts-service";

interface SinglePostProps {
  params: Promise<{ postId: string }>;
}

export default async function SinglePost({ params }: SinglePostProps) {
  const { postId } = await params;

  const post = await fetchSinglePost(Number(postId));

  return (
    <div>
      <h2>{post.title}</h2> <p>{post.body}</p>
    </div>
  );
}
