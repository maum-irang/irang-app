"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Post {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  content: string;
}

export default function CommunityPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/community/posts");
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      }
    } catch {
      console.error("게시글을 불러오는데 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-normal text-gray-800">커뮤니티</h1>
          <button
            onClick={() => router.push("/community/write")}
            className="px-5 py-2.5 bg-green-500 text-white rounded-xl font-normal text-sm transition-all duration-200 active:scale-95 hover:bg-green-600"
          >
            글쓰기
          </button>
        </div>

        {/* Post List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-gray-400 text-lg">불러오는 중...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white/90 rounded-2xl p-12 border border-gray-200/50 text-center">
            <p className="text-gray-400 text-lg mb-2">아직 게시글이 없어요</p>
            <p className="text-gray-300 text-sm">첫 번째 글을 작성해보세요!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <button
                key={post.id}
                onClick={() => router.push(`/community/${post.id}`)}
                className="w-full text-left bg-white/90 rounded-2xl p-5 border border-gray-200/50 transition-all duration-200 hover:shadow-md hover:border-green-200 active:scale-[0.98]"
              >
                <h2 className="text-base font-normal text-gray-800 mb-2 truncate">
                  {post.title}
                </h2>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span>{post.author}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>{formatDate(post.createdAt)}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
