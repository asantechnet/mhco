export const DEFAULT_PRIMARY_COLOR = "#2855a1";
export const DEFAULT_SECONDARY_COLOR = "#00a0e3";

const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";
const backendBaseUrl = configuredApiBaseUrl.replace(/\/api\/?$/, "");
const uploadedMediaUrl = (filename) => `${backendBaseUrl}/storage/media/${filename}`;

const darkLogoUrl = uploadedMediaUrl("8b90f084-bb1b-4f4c-b5b6-628e91bf9792.png");
const faviconUrl = uploadedMediaUrl("c7d5600c-bca3-4584-8571-5fa3d3cbf827.png");

export const defaultBranding = Object.freeze({
  primaryColor: DEFAULT_PRIMARY_COLOR,
  secondaryColor: DEFAULT_SECONDARY_COLOR,
  darkLogoUrl,
  whiteLogoUrl: darkLogoUrl,
  faviconUrl,
  hasDarkLogo: false,
  hasWhiteLogo: false,
  hasFavicon: false,
  darkLogoMediaId: null,
  whiteLogoMediaId: null,
  faviconMediaId: null,
});

export function isHexColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value ?? "");
}

export function toBrandingSettings(data = {}) {
  return {
    primaryColor: isHexColor(data.primary_color)
      ? data.primary_color.toLowerCase()
      : defaultBranding.primaryColor,
    secondaryColor: isHexColor(data.secondary_color)
      ? data.secondary_color.toLowerCase()
      : defaultBranding.secondaryColor,
    darkLogoUrl: data.dark_logo_url || defaultBranding.darkLogoUrl,
    whiteLogoUrl: data.white_logo_url || defaultBranding.whiteLogoUrl,
    faviconUrl: data.favicon_url || defaultBranding.faviconUrl,
    hasDarkLogo: Boolean(data.dark_logo_url),
    hasWhiteLogo: Boolean(data.white_logo_url),
    hasFavicon: Boolean(data.favicon_url),
    darkLogoMediaId: data.dark_logo_media_id ?? null,
    whiteLogoMediaId: data.white_logo_media_id ?? null,
    faviconMediaId: data.favicon_media_id ?? null,
  };
}
