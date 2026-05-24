import {
  ChefHat,
  Fingerprint,
  Pencil,
  Settings2,
  Sparkles,
  Zap,
} from "lucide-react";

export function FeaturesSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <h2 className="text-balance text-4xl font-medium lg:text-5xl">
            The foundation for restaurant management
          </h2>
          <p>
            ShardPOS is evolving to be more than just the POS. It supports an
            entire ecosystem — from invoices to the KDM and different devices
            helping owners and staffs manage restaurants.
          </p>
        </div>

        <div className="relative mx-auto grid max-w-4xl divide-x divide-y border *:p-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="size-4" />
              <h3 className="text-sm font-medium">Multiple Branches</h3>
            </div>
            <p className="text-sm">
              It supports an entire restaurant and helping manage branches.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ChefHat className="size-4" />
              <h3 className="text-sm font-medium">Chefs Loved One</h3>
            </div>
            <p className="text-sm">One POS connected to your kitchen.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Fingerprint className="size-4" />

              <h3 className="text-sm font-medium">Security</h3>
            </div>
            <p className="text-sm">Keeps your data safe and secure.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Pencil className="size-4" />

              <h3 className="text-sm font-medium">Customization</h3>
            </div>
            <p className="text-sm">Manage everything with just few clicks.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Settings2 className="size-4" />

              <h3 className="text-sm font-medium">Control</h3>
            </div>
            <p className="text-sm">
              Assign roles to your staff or take control of everything.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4" />

              <h3 className="text-sm font-medium">Real Time Inventory</h3>
            </div>
            <p className="text-sm">
              Get quick notification when inventory is near to empty.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
