import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '@/src/lib/firebase';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export interface UploadResult {
  url: string;
  fileName: string;
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return `Formato inválido (${file.type || 'desconhecido'}). Envie apenas JPG, PNG ou WEBP.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `Arquivo "${file.name}" excede o limite de 5 MB.`;
  }
  return null;
}

export async function uploadValidatedImage(
  file: File,
  folderPath: string,
): Promise<UploadResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `${folderPath}/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file, {
    contentType: file.type,
  });

  const url = await getDownloadURL(storageRef);
  return { url, fileName: safeName };
}
