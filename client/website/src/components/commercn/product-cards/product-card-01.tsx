import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { useState, type Dispatch, type SetStateAction } from "react";
import { MinusIcon, PlusIcon, Pencil } from "lucide-react";
import type { Cart } from "@/components/shopping-carts/type";
import { cn } from "@/lib/utils";
import { EditMenuItemDialog } from "@/components/edit-menu-item-dialog";

export type ProductData = {
  name: string;
  category: string;
  price: number;
  image: string;
  vegNonVeg: "veg" | "non-veg";
};

export function ProductCardOne({
  productData,
  cart,
  addToCart,
  setCart,
  isAdmin = true,
}: {
  productData: ProductData;
  cart: Cart[];
  addToCart: () => void;
  setCart: Dispatch<SetStateAction<Cart[]>>;
  isAdmin?: boolean;
}) {
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const increaseQuantity = () => {
    setCart((prev) =>
      prev.map((item) => {
        if (productData.name === item.product.name)
          return {
            ...item,
            quantity: item.quantity + 1,
            totalPrice: item.product.price * (item.quantity + 1),
          };
        return item;
      }),
    );
  };
  const decreaseQuantity = () => {
    setCart((prev) => {
      return prev
        .map((c) => {
          if (c.product.name == productData.name) {
            if (c.quantity <= 1) {
              setIsAddedToCart(false);
            }
            return {
              ...c,
              quantity: c.quantity - 1,
              totalPrice: c.product.price * (c.quantity - 1),
            };
          }
          return c;
        })
        .filter((c) => c.quantity > 0);
    });
  };
  return (
    <Card className="w-full max-w-90 h-fit">
      <CardContent>
        {/* Product Image */}
        <div className="relative mb-6">
          <div className="bg-gray-100 rounded-2xl flex items-center justify-center h-70 relative overflow-hidden">
            <img
              src={productData.image}
              alt={productData.name}
              className="w-full h-full object-fit"
            />

            {isAdmin && (
              <EditMenuItemDialog productData={productData}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-accent text-accent-foreground dark:bg-accent/50 cursor-pointer"
                >
                  <Pencil className={cn("w-6 h-6 transition-colors")} />
                </Button>
              </EditMenuItemDialog>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="mb-4">
          <CardTitle className="text-xl leading-tight mb-2">
            {productData.name}
          </CardTitle>
          <CardDescription className="text-sm">
            {productData.vegNonVeg == "veg" ? "Veg" : "Non Veg"} -{" "}
            {productData.category}
          </CardDescription>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold">${productData.price}</p>

          {isAddedToCart ? (
            <ButtonGroup aria-label="Media controls" className="h-fit">
              <Button variant="outline" size="icon" onClick={decreaseQuantity}>
                <MinusIcon />
              </Button>
              <Button variant="outline" size="icon">
                {cart.find((c) => c.product.name == productData.name)?.quantity}
              </Button>
              <Button variant="outline" size="icon" onClick={increaseQuantity}>
                <PlusIcon />
              </Button>
            </ButtonGroup>
          ) : (
            <Button
              className="cursor-pointer hover:bg-primary/75"
              onClick={() => {
                setIsAddedToCart(true);
                addToCart();
              }}
            >
              Add to Cart
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
