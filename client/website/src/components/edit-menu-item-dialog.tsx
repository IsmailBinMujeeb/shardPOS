import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ReactNode } from "react";
import type { ProductData } from "./commercn/product-cards/product-card-01";

export function EditMenuItemDialog({
  children,
  productData,
}: {
  children: ReactNode;
  productData: ProductData;
}) {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle>Edit Item</DialogTitle>
            <DialogDescription>Update item in your menu.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue={productData.name} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="image">Image</Label>
              <Input id="image" name="image" type="file" accept="image/*" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="foodType">Type</Label>
              <Select defaultValue={productData.vegNonVeg}>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Select a Type" id="foodType" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Food type</SelectLabel>
                    <SelectItem value="veg">Veg</SelectItem>
                    <SelectItem value="non-veg">Non Veg</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="category">Category</Label>
              <Select defaultValue={productData.category.toLowerCase()}>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Select a Type" id="category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Category</SelectLabel>
                    <SelectItem value="pizza">Pizza</SelectItem>
                    <SelectItem value="biryani">Biryani</SelectItem>
                    <SelectItem value="gravi">Gravi</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                name="price"
                defaultValue={productData.price}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
