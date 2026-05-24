import { useRef } from "react";
import { SendIcon } from "lucide-react";
import { Link } from "react-router-dom";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const Logo = () => {
  return (
    <Link to="#" className="flex items-center space-x-2">
      <img src="/logo.png" className="size-8" alt="ShardPOS logo" />
      <span className="text-2xl font-bold">ShardPOS</span>
    </Link>
  );
};

export function FooterSection() {
  const footerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(footerRef.current, {
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top -100%",
        scrub: true,
        pin: true,
        pinSpacing: false,
        markers: true,
      },
    });
  }, []);

  return (
    <footer className="py-12 bg-muted relative z-20" ref={footerRef}>
      <div className="container mx-auto space-y-6 px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground text-sm">
              Transform your restaurant, transform your workflow. Join the
              ShardPOS family today.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Products</h3>
            <ul className="[&_li_a]:text-muted-foreground [&_li_a]:hover:text-foreground space-y-2 [&_li_a]:block [&_li_a]:text-sm [&_li_a]:transition-colors [&_li_a]:hover:underline">
              <li>
                <Link to="/programs">Point Of Sale</Link>
              </li>
              <li>
                <Link to="/programs">Kitchen Management</Link>
              </li>
              <li>
                <Link to="/programs">Staff Management</Link>
              </li>
              <li>
                <Link to="/programs">POS Training</Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Company</h3>
            <ul className="[&_li_a]:text-muted-foreground [&_li_a]:hover:text-foreground space-y-2 [&_li_a]:block [&_li_a]:text-sm [&_li_a]:transition-colors [&_li_a]:hover:underline">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="text-muted-foreground text-sm">
              Stay updated with POS tips and offers.
            </p>
            <div className="flex space-x-2">
              <InputGroup>
                <InputGroupInput type="email" placeholder="Your email" />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton variant="secondary">
                    <span className="hidden lg:inline">Subscribe</span>
                    <SendIcon className="inline lg:hidden" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
        </div>
        <Separator className="lg:mt-10" />
        <div className="text-muted-foreground text-center">
          <div className="text-xs">
            &copy; {new Date().getFullYear()} ShardPOS. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
