"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";

export default function CommunityEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; content?: string; author?: string }>({});

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/community/posts/${id}`);
      if (response.ok) {
        const data = await response.json();
        setTitle(data.title);
        setContent(data.content);
        setAuthor(data.author);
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

  const validate = () => {
    const newErrors: { title?: string; content?: string; author?: string } = {};
    if (!title.trim()) newErrors.title = "제목을 입력해주세요";
    if (!content.trim()) newErrors.content = "내용을 입력해주세요";
    if (!author.trim()) newErrors.author = "작성자를 입력해주세요";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const response = await fetch(`/api/community/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), content: content.trim(), author: author.trim() }),
      });

      if (response.ok) {
        router.push(`/community/${id}`);
      } else {
        alert("수정에 실패했습니다.");
      }
    } catch {
      alert("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400 text-lg">불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-normal text-gray-800 mb-6">게시글 수정</h1>

        {/* Form */}
        <div className="bg-white/90 rounded-2xl p-6 border border-gray-200/50 space-y-5">
          {/* Author */}
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-2">
              작성자
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="이름을 입력하세요"
              className="w-full h-11 px-4 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-green-400 focus:ring-1 focus:ring-green-200 text-gray-800 placeholder-gray-300"
            />
            {errors.author && (
              <p className="text-red-400 text-xs mt-1">{errors.author}</p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-2">
              제목
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요"
              className="w-full h-11 px-4 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-green-400 focus:ring-1 focus:ring-green-200 text-gray-800 placeholder-gray-300"
            />
            {errors.title && (
              <p className="text-red-400 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-2">
              내용
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="내용을 입력하세요"
              rows={8}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-green-400 focus:ring-1 focus:ring-green-200 text-gray-800 placeholder-gray-300 resize-none"
            />
            {errors.content && (
              <p className="text-red-400 text-xs mt-1">{errors.content}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => router.back()}
              className="flex-1 py-3 px-4 bg-gray-100 text-gray-600 rounded-xl font-normal text-sm transition-all duration-200 active:scale-95 hover:bg-gray-200"
            >
              취소
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`flex-1 py-3 px-4 bg-green-500 text-white rounded-xl font-normal text-sm transition-all duration-200 active:scale-95 hover:bg-green-600 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "수정 중..." : "수정"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
