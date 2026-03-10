import { NextRequest, NextResponse } from "next/server";
import {
  getPostById,
  getCommentsByPostId,
  createComment,
} from "@/shared/lib/api/communityStore";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = getPostById(id);

  if (!post) {
    return NextResponse.json(
      { error: "게시글을 찾을 수 없습니다." },
      { status: 404 }
    );
  }

  const postComments = getCommentsByPostId(id);
  return NextResponse.json(postComments);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = getPostById(id);

    if (!post) {
      return NextResponse.json(
        { error: "게시글을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { content, author } = body;

    if (!content || !author) {
      return NextResponse.json(
        { error: "content, author 필드는 필수입니다." },
        { status: 400 }
      );
    }

    const comment = createComment(id, content, author);
    return NextResponse.json(comment, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 }
    );
  }
}
