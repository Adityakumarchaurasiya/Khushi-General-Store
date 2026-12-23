import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'chaurasiya_store_custom_product_images_v1';

const ProductImagesContext = createContext(null);

/**
 * Resizes and compresses an uploaded image file to a clean WebP/JPEG data URL
 * so multiple product photos fit comfortably in localStorage.
 */
function compressImageFile(file, maxSize = 640, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function ProductImagesProvider({ children }) {
  const [customImages, setCustomImages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customImages));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customImages]);

  const uploadProductImage = async (productName, file) => {
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    setCustomImages((prev) => ({
      ...prev,
      [productName]: dataUrl,
    }));
    return dataUrl;
  };

  const resetProductImage = (productName) => {
    setCustomImages((prev) => {
      const next = { ...prev };
      delete next[productName];
      return next;
    });
  };

  const resetAllImages = () => {
    setCustomImages({});
  };

  const getProductImage = (product) => {
    return customImages[product.name] || product.img;
  };

  const hasCustomImage = (productName) => Boolean(customImages[productName]);

  return (
    <ProductImagesContext.Provider
      value={{
        customImages,
        uploadProductImage,
        resetProductImage,
        resetAllImages,
        getProductImage,
        hasCustomImage,
      }}
    >
      {children}
    </ProductImagesContext.Provider>
  );
}

export function useProductImages() {
  const ctx = useContext(ProductImagesContext);
  if (!ctx) throw new Error('useProductImages must be used inside ProductImagesProvider');
  return ctx;
}
