import React, { type ReactNode } from "react";
import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CartListItem } from "./cart-item";
import type { Cart } from "./type";

export default function ShoppingCartSheet({
  children,
  cartItems,
}: {
  children: ReactNode;
  cartItems: Cart[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="flex items-center justify-center">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>{children}</SheetTrigger>
        <SheetContent side="right" className="flex w-full flex-col">
          <div className="border-b p-4">
            <h3 className="font-bold lg:text-lg">Shopping Cart</h3>
          </div>
          <div className="grow overflow-y-auto p-4 pt-0">
            <div className="divide-y *:py-4">
              {cartItems.map((item, key) => (
                <CartListItem key={key} item={item} />
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-muted/50 flex flex-col space-y-6 rounded-lg p-6">
            <div className="space-y-4">
              <h2 className="font-semibold">Order summary</h2>

              <div className="flex justify-between text-sm">
                <p>Subtotal</p>
                <p className="font-medium">
                  ${cartItems.reduce((acc, val) => acc + val.totalPrice, 0)}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <p>Tax estimate</p>
                  <TooltipProvider>
                    <Tooltip defaultOpen={false}>
                      <TooltipTrigger defaultChecked={false}>
                        <Info className="text-muted-foreground ml-1 size-3" />
                      </TooltipTrigger>
                      <TooltipContent>
                        There is a country specific taxation system.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="font-medium">$4.50</p>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4 text-sm font-medium">
                <p>Order total</p>
                <p>
                  $
                  {cartItems.reduce((acc, val) => acc + val.totalPrice, 0) +
                    4.5}
                </p>
              </div>
            </div>

            <Button
              className="w-full cursor-pointer hover:bg-primary/75 disabled:bg-secondary"
              disabled={!cartItems.length}
            >
              Checkout
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
