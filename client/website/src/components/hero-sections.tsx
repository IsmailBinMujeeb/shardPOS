import { Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(heroRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=100%",
        markers: true,
        pin: true,
        pinSpacing: false,
        scrub: true,
      },
    });
  }, []);
  return (
    <section
      className="mx-auto w-full h-screen max-w-7xl flex items-center justify-center px-6 lg:py-20"
      ref={heroRef}
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-2 rounded-full px-2 py-1"
          >
            <Sun className="size-4" />
            1.0 version is here
          </Badge>

          <div className="mx-auto max-w-xl space-y-6 text-center lg:mx-0 lg:text-start">
            <h1 className="text-5xl lg:text-6xl">
              <span>Powering the</span> <br />
              <span className="text-muted-foreground italic">modern</span>
              <span className="text-muted-foreground not-italic">
                {" "}
                POS system
              </span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Streamline sales, manage inventory, and track performance in real
              time — all from one fast, reliable point-of-sale platform.
            </p>
          </div>

          <div className="flex justify-center gap-4 lg:justify-start">
            <Button size="lg" className="rounded-full cursor-pointer">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full cursor-pointer"
            >
              Watch Demo
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 space-y-6">
          <div className="space-y-6">
            <Card className="mt-8 overflow-hidden border-none p-0 shadow-none">
              <img
                src="https://plus.unsplash.com/premium_photo-1661544508729-cc050142181e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Mobile app"
                className="aspect-4/3 w-full object-cover"
              />
            </Card>
            <Card className="bg-muted aspect-4/3 border-none shadow-none">
              <CardContent className="flex h-full flex-col justify-end">
                <div>
                  <div className="mb-2 text-4xl">27+</div>
                  <div className="text-muted-foreground">Active cities</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="-mb-8 space-y-6">
            <Card className="bg-muted aspect-4/3 border-none shadow-none">
              <CardContent className="flex h-full flex-col justify-end">
                <div>
                  <div className="mb-2 text-4xl">$14B</div>
                  <div className="text-muted-foreground">
                    Funds & Syndicates
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="aspect-4/3 border-none bg-amber-50 shadow-none dark:bg-amber-950">
              <CardContent className="flex h-full flex-col justify-end">
                <div className="mb-2 text-4xl">80+</div>
                <div className="text-muted-foreground mb-4">Active outlets</div>
                <div className="flex -space-x-2">
                  <Avatar className="border-background border-2">
                    <AvatarImage src="https://99paisa.s3.ap-south-1.amazonaws.com/fund--request/DZDbZUglYNrkL3L4HETnKz7CKVivTfkRV1ZaLGxW.jpg" />
                    <AvatarFallback>Taj Hotel</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-background border-2">
                    <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3TT2VmlDtfnQRpDqVgzMx0nO85RblPY-dpw&s" />
                    <AvatarFallback>Maratha Hotel</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-background border-2">
                    <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfrxz8ev2ksku0ZrD7cgOe_K8gj-f1ZwbtZw&s" />
                    <AvatarFallback>Ismail Family Restuarant</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-background border-2">
                    <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdbwrF1djaC5OD4UmecsCSl5RcGxMkksAqNg&s" />
                    <AvatarFallback>Flamingo Wine</AvatarFallback>
                  </Avatar>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
