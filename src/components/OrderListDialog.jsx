import { Mail, MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import { store } from '@/config/store';
import { useOrderList } from '@/context/OrderListContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function OrderListDialog() {
  const { items, open, setOpen, updateQty, clearList, estimatedTotal, buildMessage } =
    useOrderList();

  const message = encodeURIComponent(buildMessage());
  const whatsappUrl = `https://wa.me/${store.whatsapp}?text=${message}`;
  const mailUrl = `mailto:${store.email}?subject=${encodeURIComponent(
    `Order Inquiry - ${store.name}`
  )}&body=${message}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Your Retail &amp; Wholesale List</DialogTitle>
          <DialogDescription>
            Send your selected items directly to {store.owner} ({store.phone}) for instant
            confirmation.
          </DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-8 text-center">
            <p className="text-sm text-white/70">Your order list is empty.</p>
            <p className="mt-1 text-xs text-white/50">
              Browse products and click &ldquo;Add to List&rdquo; for retail or wholesale packs.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-11 w-11 rounded-lg bg-white/10 p-1 object-contain"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-white/60">
                      <span className="uppercase text-amber-300">{item.mode}</span> • {item.unit} • ₹
                      {item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQty(item.key, -1)}
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 hover:bg-white/15"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.key, 1)}
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 hover:bg-white/15"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3">
              <span className="text-sm font-medium text-amber-100">Estimated Total</span>
              <span className="font-heading text-lg font-extrabold text-amber-300">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button asChild className="flex-1">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </Button>
              <Button variant="secondary" asChild className="flex-1">
                <a href={mailUrl}>
                  <Mail className="h-4 w-4" />
                  Email Order
                </a>
              </Button>
              <Button variant="ghost" size="icon" onClick={clearList} title="Clear list">
                <Trash2 className="h-4 w-4 text-red-400" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
