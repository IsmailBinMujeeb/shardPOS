import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export type CartItem = {
  id: number;
  name: string;
  category: string;
  image: string;
  price: number;
  originalPrice: number;
  quantity: number;
};

export function ShoppingCartOne({ cartItem }: { cartItem: CartItem }) {
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const [price, setPrice] = useState(cartItem.price);

  const incrementQuantity = () => {
    setQuantity((prev) => {
      setPrice((p) => p + p);
      return prev + 1;
    });
  };
  const decrementQuantity = () =>
    setQuantity((prev) => {
      if (prev > 0) setPrice((p) => p - p);
      return Math.max(1, prev - 1);
    });

  return (
    <Card className="w-full max-w-120 bg-muted border-0 shadow-none rounded-xl not-prose p-4 flex-row gap-4">
      <div className="w-20 h-20 bg-white rounded-xl overflow-hidden shrink-0">
        <img
          src={cartItem.image}
          alt={cartItem.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <CardDescription>{cartItem.category}</CardDescription>
            <CardTitle>{cartItem.name}</CardTitle>
          </div>

          <Button size="icon" variant="ghost">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center bg-background text-foreground rounded-lg border border-gray-200">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg hover:bg-muted"
              onClick={decrementQuantity}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-sm font-medium">
              {quantity}
            </span>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg hover:bg-muted"
              onClick={incrementQuantity}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-xl font-semibold">${price.toFixed(2)}</p>
        </div>
      </div>
    </Card>
  );
}
