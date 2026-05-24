"use client";

import { Star } from "lucide-react";
import { MarqueeEffect } from "@/components/marquee-effect";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export interface TestimonialCardProps {
  name: string;
  role: string;
  img?: string;
  description: React.ReactNode;
  className?: string;
  [key: string]: any;
}

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Operations Manager, Casual Dining Group",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    description:
      "ShardPOS has streamlined our front-of-house and back-of-house operations. Order flow is clear, reporting is accurate, and staff training time was minimal.",
  },
  {
    name: "Daniel Ruiz",
    role: "Owner, Urban Brew Café",
    img: "https://randomuser.me/api/portraits/women/33.jpg",
    description:
      "ShardPOS significantly improved checkout speed during peak hours. The system handles modifiers and split bills smoothly, which our customers really appreciate.",
  },
  {
    name: "Priya Nair",
    role: "Finance Director, Restaurant Hospitality Chain",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    description:
      "The real-time sales and cost reporting in ShardPOS gives us clear visibility across locations. It’s a reliable system for managing margins and performance.",
  },
  {
    name: "Michael Thompson",
    role: "General Manager, Fine Dining Restaurant",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    description:
      "ShardPOS handles complex menus and table service exceptionally well. From coursing to table tracking, it fits perfectly into our service workflow.",
  },
  {
    name: "Victor Nguyen",
    role: "Franchise Owner, Quick Service Restaurants",
    img: "https://randomuser.me/api/portraits/men/55.jpg",
    description:
      "Managing multiple outlets is much easier with ShardPOS. Centralized reporting and consistent POS behavior across locations save us time every day.",
  },
  {
    name: "Amara Johnson",
    role: "Restaurant Operations Consultant",
    img: "https://randomuser.me/api/portraits/women/67.jpg",
    description:
      "ShardPOS is one of the most intuitive restaurant POS systems I’ve worked with. It reduces order errors and improves communication between servers and the kitchen.",
  },
  {
    name: "Leo Tanaka",
    role: "Head Chef, Modern Asian Bistro",
    img: "https://randomuser.me/api/portraits/men/78.jpg",
    description:
      "Kitchen display integration with ShardPOS has made service more efficient. Orders are clear, timed correctly, and special requests are never missed.",
  },
  {
    name: "Sophia Martinez",
    role: "Director of Operations, Fast Casual Brand",
    img: "https://randomuser.me/api/portraits/women/89.jpg",
    description:
      "Since implementing ShardPOS, our order accuracy and service speed have improved noticeably. It scales well as we open new locations.",
  },
  {
    name: "Aiden Wilson",
    role: "Technology Manager, Restaurant Group",
    img: "https://randomuser.me/api/portraits/men/92.jpg",
    description:
      "ShardPOS was easy to deploy and integrates cleanly with our payment and reporting systems. Support has been responsive and knowledgeable.",
  },
  {
    name: "Olivia Chen",
    role: "Co-Founder, Neighborhood Eatery",
    img: "https://randomuser.me/api/portraits/women/29.jpg",
    description:
      "As a small restaurant, we needed something powerful but simple. ShardPOS delivers exactly that, helping us focus more on guests and less on systems.",
  },
];

export function TestimonialCard({ item }: { item: TestimonialCardProps }) {
  return (
    <div className="bg-muted/50 hover:bg-muted mb-4 flex w-full cursor-pointer flex-col items-center justify-between gap-4 rounded-lg p-4 transition-colors">
      <div className="text-muted-foreground space-y-4">
        <p>{item.description}</p>
        <div className="flex flex-row gap-1">
          <Star className="size-4 fill-orange-500 text-orange-500" />
          <Star className="size-4 fill-orange-500 text-orange-500" />
          <Star className="size-4 fill-orange-500 text-orange-500" />
          <Star className="size-4 fill-orange-500 text-orange-500" />
          <Star className="size-4 fill-orange-500 text-orange-500" />
        </div>
      </div>

      <div className="flex w-full items-center justify-start gap-3">
        <Avatar>
          <AvatarImage src={item.img} />
        </Avatar>

        <div>
          <p className="text-foreground font-medium">{item.name}</p>
          <p className="text-muted-foreground text-xs">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-8 max-w-2xl text-center lg:mb-10">
          <Badge variant="outline" className="text-indigo-600">
            Testimonials
          </Badge>
          <h3 className="font-heading mt-4 mb-4 text-4xl sm:text-5xl lg:text-balance">
            Loved by Teams Worldwide
          </h3>
          <p className="text-muted-foreground text-balance lg:text-lg">
            Don't just take our word for it. See what our customers have to say
            about their experience.
          </p>
        </header>
        <div className="grid h-60 grid-cols-1 gap-4 overflow-hidden mask-t-from-80% mask-b-from-80% md:grid-cols-2 lg:h-150 lg:grid-cols-3">
          {[
            {
              reverse: false,
            },
            {
              reverse: true,
            },
            {
              reverse: false,
            },
          ].map((mq, i) => (
            <div>
              <MarqueeEffect
                gap={8}
                direction="vertical"
                reverse={mq.reverse}
                speed={30}
                speedOnHover={1}
              >
                {testimonials
                  .slice(i * 3, (i + 1) * 3)
                  .map((testimonial, index) => (
                    <TestimonialCard key={index} item={testimonial} />
                  ))}
              </MarqueeEffect>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
