export const DEFAULT_IOS_STORE_URL = 'https://apps.apple.com/ng/app/axoora-ai/id6772727620';
export const DEFAULT_ANDROID_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.axoora.ai';

export interface StoreUrlSettings {
  appStoreUrl?: string;
  googlePlayUrl?: string;
}

/**
 * Detects whether the current visitor is on an Apple device (iOS, iPadOS, macOS).
 */
export function isAppleDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (platform === 'MacIntel' && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1);
  const isMac = /Macintosh|Mac OS X|MacIntel/i.test(ua) || /Mac/i.test(platform);
  return isIOS || isMac;
}

/**
 * Returns the Apple TestFlight URL on iOS/iPadOS/macOS and Google Play on Android/Windows/other.
 */
export function getSmartAppStoreUrl(settings?: StoreUrlSettings): string {
  const iosUrl = settings?.appStoreUrl || DEFAULT_IOS_STORE_URL;
  const androidUrl = settings?.googlePlayUrl || DEFAULT_ANDROID_STORE_URL;
  return isAppleDevice() ? iosUrl : androidUrl;
}

/**
 * Opens the auto-detected app store directly in a new tab (with same-tab fallback if popups are blocked).
 */
export function openSmartAppStore(settings?: StoreUrlSettings): void {
  if (typeof window === 'undefined') return;
  const url = getSmartAppStoreUrl(settings);
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (!opened) {
    window.location.href = url;
  }
}
