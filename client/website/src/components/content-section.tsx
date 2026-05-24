import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export function ContentSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(imgRef.current, {
      rotateX: 18,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imgRef.current,
        start: "top 50%",
      },
      duration: 0.5,
    });

    gsap.from("#shard-pos-content", {
      opacity: 0,
      y: 200,
      duration: 0.5,
      delay: 0.2,
      stagger: 0.2,
      scrollTrigger: {
        trigger: imgRef.current,
        start: "top 20%",
      },
    });
  });
  return (
    <section className="py-16 md:py-32 bg-muted relative z-1000">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12 perspective-midrange">
        <img
          className="rounded-lg grayscale"
          src="https://images.unsplash.com/photo-1594402919317-9e67dca0a305?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="team image"
          height=""
          width=""
          ref={imgRef}
          loading="lazy"
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-12" ref={contentRef}>
          <h2 className="text-4xl font-medium" id="shard-pos-content">
            The POS ecosystem brings together your cashier, chefs and customers.
          </h2>
          <div className="space-y-6" id="shard-pos-content">
            <p>
              ShardPOS is evolving to be more than just the POS. It supports an
              entire ecosystem — from invoices to the KDM and different devices
              helping owners and staffs manage restaurants.
            </p>

            <Button
              asChild
              variant="secondary"
              size="sm"
              className="gap-1 pr-1.5"
            >
              <Link to="#">
                <span>Learn More</span>
                <ChevronRight className="size-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
