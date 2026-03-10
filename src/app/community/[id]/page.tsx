"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  author: string;
  content: string;
  createdAt: string;
  comments: Comment[];
}

export default function CommunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/community/posts/${id}`);
      if (response.ok) {
        const data = await response.json();
        setPost(data);
      } else {
        alert("게시글을 찾을 수 없습니다.");
        router.push("/community");
      }
    } catch {
      alert("게시글을 불러오는데 실패했습니다.");
      router.push("/community");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(`/api/community/posts/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        router.push("/community");
      } else {
        alert("삭제에 실패했습니다.");
      }
    } catch {
      alert("네트워크 오류가 발생했습니다.");
    }
  };

  const handleCommentSubmit = async () => {
    if (!commentAuthor.trim() || !commentContent.trim() || isSubmittingComment) return;

    try {
      setIsSubmittingComment(true);
      const response = await fetch(`/api/community/posts/${id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: commentAuthor.trim(),
          content: commentContent.trim(),
        }),
      });

      if (response.ok) {
        setCommentAuthor("");
        setCommentContent("");
        fetchPost();
      } else {
        alert("댓글 등록에 실패했습니다.");
      }
    } catch {
      alert("네트워크 오류가 발생했습니다.");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400 text-lg">불러오는 중...</p>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Post */}
        <div className="bg-white/90 rounded-2xl p-6 border border-gray-200/50 mb-4">
          <h1 className="text-xl font-normal text-gray-800 mb-3">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-400 mb-5 pb-4 border-b border-gray-100">
            <span>{post.author}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
          <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap min-h-[120px]">
            {post.content}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => router.push("/community")}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm transition-all duration-200 active:scale-95 hover:bg-gray-200"
          >
            목록으로
          </button>
          <div className="flex-1" />
          <button
            onClick={() => router.push(`/community/${id}/edit`)}
            className="px-4 py-2.5 bg-green-100 text-green-700 rounded-xl text-sm transition-all duration-200 active:scale-95 hover:bg-green-200"
          >
            수정
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2.5 bg-red-50 text-red-500 rounded-xl text-sm transition-all duration-200 active:scale-95 hover:bg-red-100"
          >
            삭제
          </button>
        </div>

        {/* Comments Section */}
        <div className="bg-white/90 rounded-2xl p-6 border border-gray-200/50">
          <h2 className="text-base font-normal text-gray-800 mb-4">
            댓글 {post.comments?.length > 0 && `(${post.comments.length})`}
          </h2>

          {/* Comment List */}
          {post.comments && post.comments.length > 0 ? (
            <div className="space-y-4 mb-6">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-4 bg-green-50/50 rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-normal text-gray-700">
                      {comment.author}
                    </span>
                    <span className="text-xs text-gray-300">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {comment.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-300 mb-6">아직 댓글이 없어요</p>
          )}

          {/* Comment Form */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <input
              type="text"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="이름"
              className="w-full h-10 px-4 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-green-400 focus:ring-1 focus:ring-green-200 text-gray-800 placeholder-gray-300"
            />
            <div className="flex gap-2">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="댓글을 입력하세요"
                rows={2}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-green-400 focus:ring-1 focus:ring-green-200 text-gray-800 placeholder-gray-300 resize-none"
              />
              <button
                onClick={handleCommentSubmit}
                disabled={!commentAuthor.trim() || !commentContent.trim() || isSubmittingComment}
                className={`self-end px-4 py-2.5 bg-green-500 text-white rounded-xl text-sm transition-all duration-200 active:scale-95 hover:bg-green-600 whitespace-nowrap ${
                  !commentAuthor.trim() || !commentContent.trim() || isSubmittingComment
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                등록
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
