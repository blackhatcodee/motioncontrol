import { NextRequest, NextResponse } from "next/server";
import { findModel } from "@/lib/models";
import {
  createImageToVideo,
  createMotionControl,
  createMusic,
  MagnificError
} from "@/lib/magnific";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  apiKey: string;
  modelId: string;
  prompt: string;
  duration?: number;
  aspectRatio?: "16:9" | "9:16" | "1:1";
  /** base64 (no prefix) OR https URL */
  image?: string;
};

export async function POST(req: NextRequest) {
  let payload: Payload;
  try {
    payload = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const { apiKey, modelId, prompt, duration, aspectRatio, image } = payload;
  const model = findModel(modelId);
  if (!model) return NextResponse.json({ error: "unknown_model" }, { status: 400 });
  if (!apiKey) return NextResponse.json({ error: "missing_api_key" }, { status: 400 });
  if (!prompt || !prompt.trim())
    return NextResponse.json({ error: "missing_prompt" }, { status: 400 });
  if (model.requiresImage && !image)
    return NextResponse.json({ error: "missing_reference_image" }, { status: 400 });

  try {
    let result: unknown;
    if (model.tab === "video-gen") {
      result = await createImageToVideo(apiKey, model.endpoint, {
        prompt,
        image,
        duration,
        aspect_ratio: aspectRatio
      });
    } else if (model.tab === "motion-control") {
      result = await createMotionControl(apiKey, model.endpoint, {
        prompt,
        image,
        duration,
        aspect_ratio: aspectRatio
      });
    } else {
      result = await createMusic(apiKey, { prompt, duration });
    }
    return NextResponse.json({ ok: true, model: model.id, tab: model.tab, data: result });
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
