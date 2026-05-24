import Dashboard from "@/components/dashboard";
import {
  ProductCardOne,
  type ProductData,
} from "@/components/commercn/product-cards/product-card-01";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import ShoppingCartSheet from "@/components/shopping-carts/shopping-carts";
import type { Cart } from "@/components/shopping-carts/type";
import { Plus } from "lucide-react";
import { NewMenuItemDialog } from "@/components/new-menu-item-dialog";

const breadcrumbItems = [
  {
    name: "Home",
    link: "/",
  },
  { name: "Menu", link: "/menu" },
];

export default function MenuPage() {
  const productData: ProductData[] = [
    {
      name: "Banana Pizza",
      category: "Pizza",
      image:
        "https://th-thumbnailer.cdn-si-edu.com/jN4R7FsBmu23RsbhazeSMvpdQTc=/1280x1280/filters:focal(1512x1210:1513x1211)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/c5/15/c515ee80-4d64-42da-b6bb-65d6e6359a68/banana_curry_pizza.jpg",
      price: 60.0,
      vegNonVeg: "veg",
    },
    {
      name: "Chaap Biryani",
      category: "Biryani",
      image:
        "https://mis.rezolpos.in/images/product/soya%20chaap%20biryani.jpg",
      price: 160.0,
      vegNonVeg: "non-veg",
    },
    {
      name: "Kawwa Khaliya",
      category: "Gravi",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Naan_Qalia.jpg/1200px-Naan_Qalia.jpg",
      price: 210.0,
      vegNonVeg: "non-veg",
    },
    {
      name: "Banana Pizza",
      category: "Pizza",
      image:
        "https://th-thumbnailer.cdn-si-edu.com/jN4R7FsBmu23RsbhazeSMvpdQTc=/1280x1280/filters:focal(1512x1210:1513x1211)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/c5/15/c515ee80-4d64-42da-b6bb-65d6e6359a68/banana_curry_pizza.jpg",
      price: 60.0,
      vegNonVeg: "veg",
    },
    {
      name: "Chaap Biryani",
      category: "Biryani",
      image:
        "https://mis.rezolpos.in/images/product/soya%20chaap%20biryani.jpg",
      price: 160.0,
      vegNonVeg: "non-veg",
    },
    {
      name: "Kawwa Khaliya",
      category: "Gravi",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Naan_Qalia.jpg/1200px-Naan_Qalia.jpg",
      price: 210.0,
      vegNonVeg: "non-veg",
    },
  ];

  const [cart, setCart] = useState<Cart[]>([]);

  return (
    <Dashboard breadcrumbItems={breadcrumbItems}>
      <div className="w-full flex justify-end px-4 gap-2">
        <NewMenuItemDialog>
          <Button className="bg-primary flex items-center justify-center cursor-pointer hover:bg-primary/75">
            <Plus size={128} />
          </Button>
        </NewMenuItemDialog>
        <ShoppingCartSheet cartItems={cart}>
          <Button
            className="w-fit ml-auto p-4 cursor-pointer hover:bg-primary/75"
            disabled={!cart.length}
          >
            Place Order
          </Button>
        </ShoppingCartSheet>
      </div>
      <div className="grid grid-cols-5 p-4 gap-4">
        {productData &&
          productData.map((item, index) => (
            <ProductCardOne
              key={index}
              productData={item}
              cart={cart}
              setCart={setCart}
              addToCart={() => {
                setCart((prev) => [
                  ...prev,
                  {
                    product: item,
                    quantity: 1,
                    totalPrice: item.price,
                  },
                ]);
              }}
            />
          ))}
      </div>
    </Dashboard>
  );
}
