import { ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToActionSection() {
  return (
    <section className="py-12 lg:py-20 bg-muted">
      <div className="mx-auto max-w-7xl px-4">
        <div className="bg-muted relative grid grid-cols-1 flex-col justify-between gap-4 overflow-hidden rounded-lg text-center lg:grid-cols-2 lg:flex-row lg:gap-10 lg:text-start">
          <header className="flex flex-col px-4 py-10 lg:px-10">
            <div className="mb-4 space-y-4">
              <h3 className="font-heading text-3xl text-balance md:text-4xl">
                Ready to Transform Your Restaurants?
              </h3>
              <p className="text-muted-foreground md:text-lg">
                Join hundreds of modern restaurants who have optimized their
                management and boosted conversions with Shard&#39;s AI-powered
                POS.
              </p>
            </div>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row! lg:justify-start">
              <Button>
                Start Free
                <ChevronRight />
              </Button>
              <Button variant="outline">Schedule a Demo</Button>
            </div>
          </header>
          <figure className="relative lg:mt-10 lg:self-end">
            <img
              className="lg:rounded-te-none aspect-video w-full rounded-tl-lg rounded-tr-lg object-cover lg:rounded-tr-none"
              width={300}
              height={300}
              src="https://cdn.pixabay.com/photo/2016/11/21/16/02/outdoor-dining-1846137_1280.jpg"
              alt="ShardPOS landing page"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
