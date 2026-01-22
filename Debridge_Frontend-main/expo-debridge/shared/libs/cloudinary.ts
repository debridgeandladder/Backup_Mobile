import Constants from 'expo-constants';
import { logMessage } from './logger';

export type CloudinaryResourceType = 'image' | 'video' | 'raw' | 'auto';

export type CloudinaryUploadOptions = {
  folder?: string;
  tags?: string[];
  uploadPreset?: string; // override default preset from config
  resourceType?: CloudinaryResourceType; // defaults to 'image'
  publicId?: string; // optional custom public_id
  context?: Record<string, string>; // key=value pairs
  // contentType?: string; // if provided, will be used for file mime type
};

export type CloudinaryUploadResponse = {
  asset_id: string;
  public_id: string;
  version: number;
  version_id: string;
  signature: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  tags: string[];
  pages?: number;
  bytes: number;
  type: string;
  etag: string;
  placeholder: boolean;
  url: string;
  secure_url: string;
  folder?: string;
  original_filename: string;
  [key: string]: any;
};

// Build-time/runtime config via Env then Expo extra
function getCloudinaryConfig() {
  // Prefer Expo public env vars
  const env = (typeof process !== 'undefined' ? (process as any).env || {} : {}) as Record<string, string | undefined>;
  const envCloud = env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME || env.CLOUDINARY_CLOUD_NAME;
  const envPreset = env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET || env.CLOUDINARY_UPLOAD_PRESET;
  const envFolder = env.EXPO_PUBLIC_CLOUDINARY_DEFAULT_FOLDER || env.CLOUDINARY_DEFAULT_FOLDER;

  if (envCloud || envPreset || envFolder) {
    return {
      cloudName: envCloud,
      uploadPreset: envPreset,
      defaultFolder: envFolder,
    } as {
      cloudName?: string;
      uploadPreset?: string;
      defaultFolder?: string;
    };
  }

  // Fallback to Expo extra
  const extra = (Constants?.expoConfig as any)?.extra || (Constants as any)?.manifest?.extra || {};
  const cloudName: string | undefined = extra?.CLOUDINARY_CLOUD_NAME || extra?.cloudinaryCloudName;
  const uploadPreset: string | undefined = extra?.CLOUDINARY_UPLOAD_PRESET || extra?.cloudinaryUploadPreset;
  const defaultFolder: string | undefined = extra?.CLOUDINARY_DEFAULT_FOLDER || extra?.cloudinaryDefaultFolder;

  return { cloudName, uploadPreset, defaultFolder } as {
    cloudName?: string;
    uploadPreset?: string;
    defaultFolder?: string;
  };
}

function ensureConfig(partialPreset?: string) {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  const finalPreset = partialPreset || uploadPreset;
  if (!cloudName) throw new Error('Cloudinary cloud name not set. Use EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME or expo.extra.CLOUDINARY_CLOUD_NAME');
  if (!finalPreset) throw new Error('Cloudinary unsigned upload preset not set. Use EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET or expo.extra.CLOUDINARY_UPLOAD_PRESET');
  return { cloudName, uploadPreset: finalPreset } as { cloudName: string; uploadPreset: string };
}

export function buildTransformString(transforms?: {
  width?: number;
  height?: number;
  crop?: 'fill' | 'fit' | 'scale' | 'thumb' | 'limit' | 'lfill' | 'pad' | 'lpad' | 'mpad';
  gravity?: 'auto' | 'face' | string;
  quality?: number | 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low';
  format?: string; // e.g., 'jpg', 'webp'
  effect?: string; // e.g., 'sharpen', 'blur:200'
}): string {
  if (!transforms) return '';
  const parts: string[] = [];
  if (transforms.width) parts.push(`w_${transforms.width}`);
  if (transforms.height) parts.push(`h_${transforms.height}`);
  if (transforms.crop) parts.push(`c_${transforms.crop}`);
  if (transforms.gravity) parts.push(`g_${transforms.gravity}`);
  if (transforms.quality) parts.push(`q_${transforms.quality}`);
  if (transforms.effect) parts.push(`e_${transforms.effect}`);
  return parts.join(',');
}

export function getCloudinaryUrl(
  publicId: string,
  options?: {
    resourceType?: CloudinaryResourceType;
    transforms?: Parameters<typeof buildTransformString>[0];
    format?: string;
  }
) {
  const { cloudName } = ensureConfig(undefined);
  const resourceType = options?.resourceType || 'image';
  const transform = buildTransformString(options?.transforms);
  const fmt = options?.format ? `.${options.format}` : '';
  const transformPath = transform ? `${transform}/` : '';
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformPath}${publicId}${fmt}`;
}

export async function uploadToCloudinary(
  localUriOrBase64: string,
  opts: CloudinaryUploadOptions = {}
): Promise<CloudinaryUploadResponse> {
  const { cloudName, uploadPreset } = ensureConfig(opts.uploadPreset);
  const resourceType = opts.resourceType || 'image';

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

  const form = new FormData();

  // Support base64 string (data uri) or file uri
  const isBase64 = localUriOrBase64.startsWith('data:') || /^[A-Za-z0-9+/=]+$/.test(localUriOrBase64.slice(0, 50));
  if (isBase64) {
    form.append('file', localUriOrBase64);
  } else {
    const uri = localUriOrBase64;
    const fileName = uri.split('/').pop() || `upload_${Date.now()}.jpg`;
    // React Native FormData file entry
    // @ts-ignore - TS doesn't know React Native's File spec here
    form.append('file', { uri, name: fileName, type: 'application/octet-stream' });
  }

  form.append('upload_preset', uploadPreset);
  if (opts.folder) form.append('folder', opts.folder);
  if (opts.tags && opts.tags.length) form.append('tags', opts.tags.join(','));
  if (opts.publicId) form.append('public_id', opts.publicId);
  if (opts.context) {
    Object.entries(opts.context).forEach(([k, v]) => form.append(`context`, `${k}=${v}`));
  }

  try {
    logMessage('Cloudinary', 'Uploading asset', {
      endpoint,
      resourceType,
      folder: opts.folder,
      tags: opts.tags,
      publicId: opts.publicId,
    });

    const res = await fetch(endpoint, {
      method: 'POST',
      body: form as any,
      headers: {
        // NOTE: Let RN set proper multipart boundary
      },
    });

    const json = (await res.json()) as CloudinaryUploadResponse & { error?: any };

    if (!res.ok || (json as any)?.error) {
      throw new Error((json as any)?.error?.message || `Cloudinary upload failed with status ${res.status}`);
    }

    logMessage('Cloudinary', 'Upload success', { public_id: json.public_id, url: json.secure_url });
    return json;
  } catch (error) {
    logMessage('Cloudinary', 'Upload failed', error);
    throw error;
  }
}

export function isCloudinaryUrl(url?: string): boolean {
  if (!url) return false;
  return /https?:\/\/res\.cloudinary\.com\//.test(url);
}

export function optimizeImageUrl(url: string, quality: number = 60): string {
  if (!isCloudinaryUrl(url)) {
    return url; // Return original URL if it's not a Cloudinary URL
  }

  // Simply append quality parameter to the URL
  return `${url}?q_${quality}`;
}

export const Cloudinary = {
  upload: uploadToCloudinary,
  url: getCloudinaryUrl,
  isUrl: isCloudinaryUrl,
  optimizeUrl: optimizeImageUrl,
}; 