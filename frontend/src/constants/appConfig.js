const GOOGLE_MAPS_BASE_URL = 'https://maps.google.com/?q=';
const QR_PATH_PREFIX = '/qr';

export function buildQrUrl(qrToken) {
  if (!qrToken) return '';
  return `${window.location.origin}${QR_PATH_PREFIX}/${qrToken}`;
}

export function buildGoogleMapsUrl(lat, lng) {
  return `${GOOGLE_MAPS_BASE_URL}${lat},${lng}`;
}
