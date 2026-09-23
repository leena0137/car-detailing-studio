/**
 * Image URL normalization and Google Link handler utilities.
 *
 * Automatically converts Google Drive share links, Google Image search links,
 * Google UserContent URLs, and Dropbox links into high-speed, direct-embeddable image URLs.
 */

export interface NormalizedImageResult {
  url: string;
  originalUrl: string;
  isGoogleLink: boolean;
  isConverted: boolean;
  type?: 'google-drive' | 'google-search' | 'google-photos' | 'google-usercontent' | 'dropbox' | 'standard';
  hint?: string;
  fileId?: string;
}

export const FALLBACK_SERVICE_IMAGE =
  'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85';

/**
 * Normalizes any image URL, converting Google Drive, Google Search, and other formats
 * to clean direct embed URLs suitable for HTML <img> tags.
 */
export function normalizeImageUrl(inputUrl?: string | null): NormalizedImageResult {
  if (!inputUrl || typeof inputUrl !== 'string') {
    return {
      url: '',
      originalUrl: '',
      isGoogleLink: false,
      isConverted: false,
      type: 'standard',
    };
  }

  const raw = inputUrl.trim();
  if (!raw) {
    return {
      url: '',
      originalUrl: raw,
      isGoogleLink: false,
      isConverted: false,
      type: 'standard',
    };
  }

  // Handle data URIs or relative paths directly
  if (raw.startsWith('data:image/') || raw.startsWith('/') || raw.startsWith('./')) {
    return {
      url: raw,
      originalUrl: raw,
      isGoogleLink: false,
      isConverted: false,
      type: 'standard',
    };
  }

  // 1. Check for Google Search Image Result URL
  // e.g. https://www.google.com/imgres?imgurl=https%3A%2F%2F...&imgrefurl=...
  if (raw.includes('google.') && (raw.includes('imgurl=') || raw.includes('imgres'))) {
    try {
      const parsed = new URL(raw);
      const imgurlParam = parsed.searchParams.get('imgurl');
      if (imgurlParam) {
        const decoded = decodeURIComponent(imgurlParam);
        return {
          url: decoded,
          originalUrl: raw,
          isGoogleLink: true,
          isConverted: true,
          type: 'google-search',
          hint: 'Extracted direct image source from Google Image Search result.',
        };
      }
    } catch {
      const match = raw.match(/[?&]imgurl=([^&]+)/);
      if (match && match[1]) {
        return {
          url: decodeURIComponent(match[1]),
          originalUrl: raw,
          isGoogleLink: true,
          isConverted: true,
          type: 'google-search',
          hint: 'Extracted direct image source from Google Image Search result.',
        };
      }
    }
  }

  // 2. Check for Google Drive links:
  // e.g. https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
  // e.g. https://drive.google.com/open?id={FILE_ID}
  // e.g. https://drive.google.com/uc?id={FILE_ID}
  // e.g. https://docs.google.com/file/d/{FILE_ID}
  // e.g. https://drive.google.com/thumbnail?id={FILE_ID}
  const isDriveLink =
    raw.includes('drive.google.com') ||
    raw.includes('docs.google.com/file') ||
    raw.includes('docs.google.com/uc') ||
    raw.includes('drive.google.com/uc');

  if (isDriveLink) {
    let fileId: string | null = null;

    // Try extracting from /file/d/{ID}
    const fileDMatch = raw.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileDMatch && fileDMatch[1]) {
      fileId = fileDMatch[1];
    }

    // Try extracting from [?&]id={ID}
    if (!fileId) {
      const idMatch = raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
      if (idMatch && idMatch[1]) {
        fileId = idMatch[1];
      }
    }

    // Try extracting from /d/{ID}
    if (!fileId) {
      const dMatch = raw.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (dMatch && dMatch[1]) {
        fileId = dMatch[1];
      }
    }

    if (fileId) {
      // Google's high-speed public CDN endpoint for Drive images:
      // lh3.googleusercontent.com/d/{FILE_ID} serves the raw image directly
      const directUrl = `https://lh3.googleusercontent.com/d/${fileId}`;
      return {
        url: directUrl,
        originalUrl: raw,
        isGoogleLink: true,
        isConverted: true,
        type: 'google-drive',
        fileId,
        hint: 'Converted Google Drive link to direct image stream. In Google Drive, ensure General Access is set to "Anyone with the link" as Viewer.',
      };
    }
  }

  // 3. Check for Google UserContent:
  // e.g. https://lh3.googleusercontent.com/...
  if (raw.includes('googleusercontent.com')) {
    // If it has a tiny dimension suffix like =s96 or =s120 or =w200, scale up to high-definition
    let optimized = raw;
    if (/=[swh]\d+/.test(raw)) {
      optimized = raw.replace(/=[swh]\d+[^&]*/g, '=w1600');
    } else if (!raw.includes('=')) {
      optimized = `${raw}=w1600`;
    }
    return {
      url: optimized,
      originalUrl: raw,
      isGoogleLink: true,
      isConverted: optimized !== raw,
      type: 'google-usercontent',
      hint: 'Google Usercontent image formatted for ultra high-definition display.',
    };
  }

  // 4. Check for Google Photos share links:
  if (raw.includes('photos.app.goo.gl') || raw.includes('photos.google.com/share')) {
    return {
      url: raw,
      originalUrl: raw,
      isGoogleLink: true,
      isConverted: false,
      type: 'google-photos',
      hint: 'Google Photos share links cannot be directly embedded by web browsers. Right-click the photo inside Google Photos and click "Copy image address", or upload the file directly.',
    };
  }

  // 5. Check for Dropbox links:
  if (raw.includes('dropbox.com')) {
    const direct = raw.replace('?dl=0', '?raw=1').replace('&dl=0', '&raw=1');
    return {
      url: direct,
      originalUrl: raw,
      isGoogleLink: false,
      isConverted: direct !== raw,
      type: 'dropbox',
      hint: 'Converted Dropbox link to direct media stream.',
    };
  }

  return {
    url: raw,
    originalUrl: raw,
    isGoogleLink: false,
    isConverted: false,
    type: 'standard',
  };
}

/**
 * Returns safe URL for <img> tags with fallback support.
 */
export function getSafeImageUrl(url?: string | null, fallback: string = FALLBACK_SERVICE_IMAGE): string {
  if (!url || typeof url !== 'string' || !url.trim()) {
    return fallback;
  }
  const result = normalizeImageUrl(url);
  return result.url || fallback;
}

/**
 * Curated preset studio photography for car detailing services.
 * Allows studio admins to select verified high-resolution images in 1 click.
 */
export interface StudioPresetImage {
  id: string;
  name: string;
  category: string;
  url: string;
  description: string;
}

export const PRESET_STUDIO_IMAGES: StudioPresetImage[] = [
  {
    id: 'preset_ceramic_1',
    name: 'Ceramic Coating Reflection',
    category: 'Paint Protection',
    url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85',
    description: 'Deep mirror reflection on a freshly ceramic-coated sports coupe',
  },
  {
    id: 'preset_correction_1',
    name: 'Precision Paint Correction',
    category: 'Paint Restoration',
    url: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=85',
    description: 'Dual-action machine polisher removing swirl marks under inspection LED',
  },
  {
    id: 'preset_interior_1',
    name: 'Luxury Interior Steam & Leather',
    category: 'Interior Care',
    url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85',
    description: 'Pristine matte-finish leather seats and dashboard detail',
  },
  {
    id: 'preset_exterior_1',
    name: 'Snow Foam Decontamination Wash',
    category: 'Exterior Care',
    url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85',
    description: 'Active thick snow foam encapsulation on a performance vehicle',
  },
  {
    id: 'preset_ppf_1',
    name: 'Self-Healing PPF Film Installation',
    category: 'Paint Protection',
    url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    description: 'Precision squeegee installation of clear paint protection film',
  },
  {
    id: 'preset_wheels_1',
    name: 'Wheels & Caliper Ceramic Detail',
    category: 'Exterior Care',
    url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85',
    description: 'Deep iron decontamination and ceramic sealing on alloy wheels',
  },
  {
    id: 'preset_gloss_1',
    name: 'Hyper-Gloss Wet Look Finish',
    category: 'Paint Enhancement',
    url: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85',
    description: 'High optical clarity and metallic flake pop under studio spotlights',
  },
  {
    id: 'preset_engine_1',
    name: 'Engine Bay Steam & Dressing',
    category: 'Maintenance',
    url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85',
    description: 'Degreased, steam-cleaned and satin-dressed supercar engine bay',
  },
];
