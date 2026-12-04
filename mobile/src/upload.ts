// Putting something from this phone into the shared history: seal the meta
// and the blob with the sharing key, PUT them, and record the item locally
// so it shows up before the change feed echoes it back.

import * as Crypto from "expo-crypto";
import { File } from "expo-file-system";
import { AUTO_DOWNLOAD_BYTES, concatFiles, encodeMeta, type FileMeta, type Kind, type Meta } from "./protocol/meta";
import type { SyncEngine } from "./sync";
import { pngSize, writeFiles, writeImage } from "./blobs";
import { makeThumb } from "./clipboard";

export interface Draft {
  kind: Kind;
  text?: string;
  /// PNG bytes for images.
  png?: Uint8Array;
  /// A URI the image can be shown from without re-encoding `png` in JS.
  preview?: string;
  files?: { name: string; bytes: Uint8Array }[];
  /// App the content came from, when known.
  app?: string;
}

export const MB = 1024 * 1024;

export function newItemId(): string {
  const bytes = Crypto.getRandomBytes(16);
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return hex;
}

export function isLink(text: string): boolean {
  const t = text.trim();
  return /^https?:\/\/\S+$/i.test(t) && !/\s/.test(t);
}

/// Null when the draft fits the relay's limits, else why not.
export function tooLarge(draft: Draft, maxBlobMb: number): string | null {
  const size = draft.png?.length ?? draft.files?.reduce((n, f) => n + f.bytes.length, 0) ?? 0;
  return uploadSizeError(size, maxBlobMb);
}

function uploadSizeError(size: number, maxBlobMb: number): string | null {
  if (size > maxBlobMb * MB) return `파일이 너무 커요. ${maxBlobMb}MB까지 업로드할 수 있어요.`;
  return null;
}

/// Check the combined size before loading the files into memory.
export async function readFileDraft(sources: { uri: string; name?: string | null }[], maxBlobMb: number): Promise<Draft> {
  const files = sources.map(({ uri, name }) => ({ file: new File(uri), name }));
  const sizeError = uploadSizeError(files.reduce((size, { file }) => size + file.size, 0), maxBlobMb);
  if (sizeError) throw new Error(sizeError);

  const attachments: NonNullable<Draft["files"]> = [];
  for (const { file, name } of files) {
    attachments.push({ name: name || file.name, bytes: await file.bytes() });
  }
  return { kind: "files", files: attachments };
}

export async function upload(engine: SyncEngine, deviceName: string, draft: Draft): Promise<string> {
  const id = newItemId();
  const now = Date.now();
  const files: FileMeta[] | undefined = draft.files?.map((f) => ({ name: f.name, size: f.bytes.length }));
  const blob = draft.kind === "image" ? draft.png : draft.kind === "files" && draft.files ? concatFiles(draft.files.map((f) => f.bytes)) : undefined;
  const size = draft.kind === "image" && draft.png ? pngSize(draft.png) : null;
  const thumb =
    draft.kind === "image" && draft.png && draft.png.length > AUTO_DOWNLOAD_BYTES && draft.preview
      ? await makeThumb(draft.preview, size)
      : undefined;
  const meta: Meta = {
    v: 2,
    kind: draft.kind,
    text: draft.kind === "text" || draft.kind === "link" ? draft.text : undefined,
    files,
    from: deviceName,
    app: draft.app,
    copied_at: now,
    width: size?.width,
    height: size?.height,
    thumb,
  };
  const envelope = engine.key.seal("meta", id, encodeMeta(meta));
  const result = await engine.relay.putItem(id, envelope, blob !== undefined);
  if (result === "deleted") throw new Error("이미 지워진 항목이에요.");
  if (result.blobPending && blob) {
    await engine.relay.uploadBlob(id, engine.key.seal("blob", id, blob));
  }
  // Keep a local copy so the item appears at once and its blob is not re-downloaded.
  if (draft.kind === "image" && draft.png) {
    await writeImage(id, draft.png);
  } else if (draft.kind === "files" && files && blob) {
    await writeFiles(id, files, blob);
  }
  await engine.db.upsert({
    id,
    seq: 0,
    origin: engine.deviceId,
    kind: draft.kind,
    text: meta.text ?? null,
    files: files ?? null,
    from: deviceName,
    app: draft.app ?? null,
    color: null,
    icon: null,
    copied_at: now,
    updated_at: now,
    blob_size: blob?.length ?? null,
    blob_state: blob ? "ready" : "none",
    width: size?.width ?? null,
    height: size?.height ?? null,
    thumb: thumb ?? null,
  });
  engine.poke();
  return id;
}
