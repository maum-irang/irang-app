import { NextRequest, NextResponse } from "next/server";
import {
  getAllPosts,
  createPost,
} from "@/shared/lib/api/communityStore";

export async function GET() {
  const posts = getAllPosts();
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, author } = body;

    if (!title || !content || !author) {
      return NextResponse.json(
        { error: "title, content, author 필드는 필수입니다." },
        { status: 400 }
      );
    }

    const post = createPost(title, content, author);
    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 }
    );
  }
}
