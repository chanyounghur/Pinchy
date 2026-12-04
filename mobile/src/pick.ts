// Drafts from the phone's album and file pickers. One photo becomes an
// image item. Videos and selections with multiple items go as files.

import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { toPng } from "./clipboard";
import { readFileDraft, type Draft } from "./upload";

/// Opens the album. Null when the user picked nothing.
export async function pickAlbum(includeVideos: boolean, maxBlobMb: number): Promise<Draft | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: includeVideos ? ["images", "videos"] : ["images"],
    allowsMultipleSelection: true,
    selectionLimit: 20,
    quality: 1,
    exif: false,
  });
  if (result.canceled || result.assets.length === 0) return null;
  const first = result.assets[0]!;
  if (result.assets.length === 1 && first.type !== "video") {
    return { kind: "image", png: await toPng(first.uri, first.mimeType ?? "image/jpeg"), preview: first.uri };
  }
  return readFileDraft(result.assets.map((asset) => ({ uri: asset.uri, name: asset.fileName })), maxBlobMb);
}

/// Opens the system file picker. Null when the user picked nothing.
export async function pickFiles(maxBlobMb: number): Promise<Draft | null> {
  const result = await DocumentPicker.getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
  if (result.canceled || result.assets.length === 0) return null;
  return readFileDraft(result.assets, maxBlobMb);
}

// A draft picked on the add sheet is handed to the upload screen here, since
// bytes do not travel through route params.
let pending: Draft | null = null;

export function setPendingDraft(draft: Draft): void {
  pending = draft;
}

export function takePendingDraft(): Draft | null {
  const d = pending;
  pending = null;
  return d;
}
