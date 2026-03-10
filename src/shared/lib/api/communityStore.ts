export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  content: string;
  author: string;
  createdAt: string;
}

const posts: Post[] = [];
const comments: Comment[] = [];

let postIdCounter = 1;
let commentIdCounter = 1;

export function getAllPosts(): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getPostById(id: string): Post | undefined {
  return posts.find((p) => p.id === id);
}

export function createPost(
  title: string,
  content: string,
  author: string
): Post {
  const now = new Date().toISOString();
  const post: Post = {
    id: String(postIdCounter++),
    title,
    content,
    author,
    createdAt: now,
    updatedAt: now,
  };
  posts.push(post);
  return post;
}

export function updatePost(
  id: string,
  data: Partial<Pick<Post, "title" | "content" | "author">>
): Post | null {
  const post = posts.find((p) => p.id === id);
  if (!post) return null;

  if (data.title !== undefined) post.title = data.title;
  if (data.content !== undefined) post.content = data.content;
  if (data.author !== undefined) post.author = data.author;
  post.updatedAt = new Date().toISOString();

  return post;
}

export function deletePost(id: string): boolean {
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return false;

  posts.splice(index, 1);
  // Also remove associated comments
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === id) {
      comments.splice(i, 1);
    }
  }
  return true;
}

export function getCommentsByPostId(postId: string): Comment[] {
  return comments.filter((c) => c.postId === postId);
}

export function createComment(
  postId: string,
  content: string,
  author: string
): Comment {
  const comment: Comment = {
    id: String(commentIdCounter++),
    postId,
    content,
    author,
    createdAt: new Date().toISOString(),
  };
  comments.push(comment);
  return comment;
}
