import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../../api";

interface Params {
  params: Promise<{ taskId: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { taskId } = await params;
  try {
    const { data } = await api.get(`/tasks/${taskId}`);
    return NextResponse.json(data);
  } catch (error) {
    const err = error as ApiError;
    return NextResponse.json(
      { error: err.response?.data.error ?? err.message },
      { status: err.status },
    );
  }
}
