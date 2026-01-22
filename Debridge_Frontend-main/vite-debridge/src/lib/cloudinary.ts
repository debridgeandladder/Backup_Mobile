export type CloudinaryResourceType = 'image' | 'video' | 'raw' | 'auto';

export type CloudinaryUploadOptions = {
  folder?: string;
  tags?: string[];
  uploadPreset?: string;
  resourceType?: CloudinaryResourceType;
  publicId?: string;
  context?: Record<string, string>;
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

function getCloudinaryConfig() {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  const defaultFolder = import.meta.env.VITE_CLOUDINARY_DEFAULT_FOLDER;

  return { cloudName, uploadPreset, defaultFolder };
}

function ensureConfig(partialPreset?: string) {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  const finalPreset = partialPreset || uploadPreset;
  if (!cloudName) throw new Error('Cloudinary cloud name not set. Use VITE_CLOUDINARY_CLOUD_NAME');
  if (!finalPreset) throw new Error('Cloudinary upload preset not set. Use VITE_CLOUDINARY_UPLOAD_PRESET');
  return { cloudName, uploadPreset: finalPreset };
}

export function getCloudinaryUrl(
  publicId: string,
  options?: {
    resourceType?: CloudinaryResourceType;
    transforms?: {
      width?: number;
      height?: number;
      crop?: 'fill' | 'fit' | 'scale' | 'thumb' | 'limit' | 'lfill' | 'pad' | 'lpad' | 'mpad';
      gravity?: 'auto' | 'face' | string;
      quality?: number | 'auto';
      format?: string;
      effect?: string;
    };
    format?: string;
  }
) {
  const { cloudName } = ensureConfig();
  const resourceType = options?.resourceType || 'image';
  const transform = options?.transforms ? buildTransformString(options.transforms) : '';
  const fmt = options?.format ? `.${options.format}` : '';
  const transformPath = transform ? `${transform}/` : '';
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformPath}${publicId}${fmt}`;
}

function buildTransformString(transforms: NonNullable<Parameters<typeof getCloudinaryUrl>[1]>['transforms']): string {
  const parts: string[] = [];
  if (transforms?.width) parts.push(`w_${transforms.width}`);
  if (transforms?.height) parts.push(`h_${transforms.height}`);
  if (transforms?.crop) parts.push(`c_${transforms.crop}`);
  if (transforms?.gravity) parts.push(`g_${transforms.gravity}`);
  if (transforms?.quality) parts.push(`q_${transforms.quality}`);
  if (transforms?.effect) parts.push(`e_${transforms.effect}`);
  return parts.join(',');
}

export async function uploadToCloudinary(
  file: File | string,
  opts: CloudinaryUploadOptions = {}
): Promise<CloudinaryUploadResponse> {
  const { cloudName, uploadPreset } = ensureConfig(opts.uploadPreset);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const form = new FormData();

  if (typeof file === 'string') {
    form.append('file', file);
  } else {
    form.append('file', file);
  }

  form.append('upload_preset', uploadPreset);
  if (opts.folder) form.append('folder', opts.folder);
  if (opts.tags && opts.tags.length) form.append('tags', opts.tags.join(','));
  if (opts.publicId) form.append('public_id', opts.publicId);
  if (opts.context) {
    Object.entries(opts.context).forEach(([k, v]) => form.append('context', `${k}=${v}`));
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    body: form,
  });

  const json = (await res.json()) as CloudinaryUploadResponse & { error?: any };

  if (!res.ok || json.error) {
    throw new Error(json.error?.message || `Cloudinary upload failed with status ${res.status}`);
  }

  return json;
}

export function isCloudinaryUrl(url?: string): boolean {
  if (!url) return false;
  return /https?:\/\/res\.cloudinary\.com\//.test(url);
}

export function optimizeImageUrl(url: string, quality: number = 60): string {
  if (!isCloudinaryUrl(url)) return url;
  return `${url}?q_${quality}`;
}

export const Cloudinary = {
  upload: uploadToCloudinary,
  url: getCloudinaryUrl,
  isUrl: isCloudinaryUrl,
  optimizeUrl: optimizeImageUrl,
};