import { NextResponse } from "next/server";
import { api, ApiError } from "../api";

export async function GET() {
  try {
    const res = await api.get("/post");
    return NextResponse.json(res.data);
  } catch (error) {
    const err = error as ApiError;
    return NextResponse.json(
      { error: err.response?.data.error ?? err.message },
      { status: err.status },
    );
  }
}
