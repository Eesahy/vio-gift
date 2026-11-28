import imageCompression from "browser-image-compression";

// Shrinks a photo in the browser before upload: max 1600px, WebP, about 600 KB at most.
// The server re-checks and re-encodes it anyway; this just saves the admin's data and time.
export function compressImage(file) {
  return imageCompression(file, {
    maxWidthOrHeight: 1600,
    maxSizeMB: 0.6,
    initialQuality: 0.8,
    fileType: "image/webp",
    useWebWorker: true,
  });
}

// Delivery transformations (https://cloudinary.com/documentation/transformation_reference):
// crop/resize first, then f_auto (best format for the browser) and q_auto (automatic quality).
export const IMAGE_SIZES = {
  card: "c_fill,g_auto,w_600,h_450/f_auto,q_auto",
  thumb: "c_fill,g_auto,w_200,h_200/f_auto,q_auto",
  detail: "c_limit,w_1200,h_1200/f_auto,q_auto",
};

// Adds a size transformation to Cloudinary URLs; other URLs (e.g. Unsplash seed photos) pass through.
export function cldImage(url, size = "card") {
  if (typeof url !== "string" || !url.startsWith("https://res.cloudinary.com/")) return url;
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (i === -1) return url;
  const at = i + marker.length;
  return `${url.slice(0, at)}${IMAGE_SIZES[size] || size}/${url.slice(at)}`;
}
