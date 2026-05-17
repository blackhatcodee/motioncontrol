import { NextRequest, NextResponse } from "next/server";
import { findModel } from "@/lib/models";
import {
  getImageToVideoTask,
  getMusicTask,
  getVideoTask,
  MagnificError
} from "@/lib/magnific";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const apiKey = req.headers.get("x-magnific-key") ?? "";
  const modelId = url.searchParams.get("modelId") ?? "";
  const taskId = url.searchParams.get("taskId") ?? "";

  if (!apiKey) return NextResponse.json({ error: "missing_api_key" }, { status: 400 });
  if (!taskId) return NextResponse.json({ error: "missing_task_id" }, { status: 400 });
  const model = findModel(modelId);
  if (!model) return NextResponse.json({ error: "unknown_model" }, { status: 400 });

  try {
    let result: unknown;
    if (model.tab === "video-gen") {
      result = await getImageToVideoTask(apiKey, model.endpoint, taskId);
    } else if (model.tab === "motion-control") {
      result = await getVideoTask(apiKey, model.endpoint, taskId);
    } else {
      result = await getMusicTask(apiKey, taskId);
    }
    return NextResponse.json({ ok: true, data: result });
  } catch (err) {
    if (err instanceof MagnificError) {
      return NextResponse.json(
        { ok: false, error: "magnific_error", status: err.status, body: err.body },
        { status: err.status }
      );
    }
    return NextResponse.json(
      { ok: false, error: "internal_error", message: (err as Error).message },
      { status: 500 }
    );
  }
}
