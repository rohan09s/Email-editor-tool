// src/utils/imageUtils.js
// small, dependency-free image resizer/compressor
export async function resizeAndCompressImage(file, { maxWidth = 1200, quality = 0.8, keepPNG = false } = {}) {
  if (!file) throw new Error('No file provided');

  // create image element
  const imgUrl = URL.createObjectURL(file);
  const img = await new Promise((res, rej) => {
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.onload = () => { res(i); URL.revokeObjectURL(imgUrl); };
    i.onerror = (e) => { URL.revokeObjectURL(imgUrl); rej(e); };
    i.src = imgUrl;
  });

  // If image already smaller than limit, read as dataURL directly (to avoid re-encoding)
  if (img.width <= maxWidth && file.size < 200 * 1024) {
    // small file -> return original as data URL
    return await new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(file);
    });
  }

  const ratio = Math.min(1, maxWidth / img.width);
  const width = Math.round(img.width * ratio);
  const height = Math.round(img.height * ratio);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);

  const isPNG = file.type === 'image/png' || file.type === 'image/webp';
  if (keepPNG && isPNG) {
    return canvas.toDataURL('image/png');
  } else {
    return canvas.toDataURL('image/jpeg', quality);
  }
}