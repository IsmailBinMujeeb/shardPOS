import { MarqueeEffect } from "@/components/marquee-effect";

const logos = [
  {
    name: "OpenAi",
    img: "https://cdn.worldvectorlogo.com/logos/openai-logo-1.svg",
  },
  {
    name: "Microsoft Copilot",
    img: "https://cdn.worldvectorlogo.com/logos/microsoft-copilot-logo.svg",
  },
  {
    name: "Deepseek Ai",
    img: "https://cdn.worldvectorlogo.com/logos/deepseek-ai-seeklogo.svg",
  },
  {
    name: "Gemini",
    img: "https://cdn.worldvectorlogo.com/logos/gemini-ai.svg",
  },
  {
    name: "Grok",
    img: "https://cdn.worldvectorlogo.com/logos/grok-3.svg",
  },
  {
    name: "Lovable",
    img: "https://cdn.worldvectorlogo.com/logos/lovable.svg",
  },
];

export function ClientSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-4xl px-8">
        {logos.length > 0 && (
          <MarqueeEffect className="" gap={50}>
            {logos.map((logo) => (
              <div className="flex items-center">
                <img src={logo.img} className="w-32.5" alt={logo.name} />
              </div>
            ))}
          </MarqueeEffect>
        )}
      </div>
    </section>
  );
}
