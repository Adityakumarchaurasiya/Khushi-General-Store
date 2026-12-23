import { useRef, useState } from 'react';
import { Camera, ImagePlus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { products } from '@/data/products';
import { useProductImages } from '@/context/ProductImagesContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export default function ProductPhotoManagerDialog({ open, onOpenChange }) {
  const {
    customImages,
    getProductImage,
    hasCustomImage,
    uploadProductImage,
    resetProductImage,
    resetAllImages,
  } = useProductImages();
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const fileRef = useRef(null);

  const customCount = Object.keys(customImages).length;
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const triggerUpload = (productName) => {
    setActiveProduct(productName);
    fileRef.current?.click();
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeProduct) return;
    await uploadProductImage(activeProduct, file);
    e.target.value = '';
    setActiveProduct(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[86vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display text-2xl">
            <ImagePlus className="h-5 w-5 text-amber-300" />
            Product Photo Studio
          </DialogTitle>
          <DialogDescription>
            Upload real shop photos for any of your {products.length} products. Photos are
            compressed and saved automatically in your browser.
          </DialogDescription>
        </DialogHeader>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter products..."
              className="h-10 pl-9"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-white/65">
            <span>{customCount} custom uploaded</span>
            {customCount > 0 && (
              <Button variant="ghost" size="sm" onClick={resetAllImages} className="text-red-300">
                <Trash2 className="h-3.5 w-3.5" />
                Reset All
              </Button>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => {
            const isCustom = hasCustomImage(p.name);
            return (
              <div
                key={p.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={getProductImage(p)}
                    alt={p.name}
                    className={cn(
                      'h-12 w-12 shrink-0 rounded-lg border border-white/10 bg-[#061311]/80',
                      isCustom ? 'object-cover' : 'object-contain p-1.5'
                    )}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{p.name}</p>
                    <p className="truncate text-xs text-white/55">{p.category}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isCustom && (
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => resetProductImage(p.name)}
                      title="Reset photo"
                      className="h-8 w-8 text-white/60 hover:text-red-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant={isCustom ? 'secondary' : 'default'}
                    onClick={() => triggerUpload(p.name)}
                    className="h-8 px-3 text-xs"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {isCustom ? 'Change' : 'Upload'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
