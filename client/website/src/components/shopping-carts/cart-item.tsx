import { Button } from "@/components/ui/button";

import type { Cart } from "./type";

export function CartListItem({ item }: { item: Cart }) {
  return (
    <div key={item.product.name} className="flex items-start space-x-4">
      <div className="relative shrink-0">
        <img
          src={item.product.image}
          className="aspect-square rounded-md object-cover"
          width={60}
          height={60}
          alt={item.product.name}
        />
      </div>

      <div className="flex-1">
        <div className="flex justify-between">
          <div className="space-y-1">
            <h3 className="font-medium truncate">{item.product.name}</h3>
            <span className="text-xs">
              {item.product.vegNonVeg} | {item.product.category}
            </span>
            <p className="text-sm">{item.totalPrice}</p>
          </div>

          <div className="flex flex-col space-x-4 sm:flex-row">
            <Button variant={"ghost"}>{item.quantity}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
