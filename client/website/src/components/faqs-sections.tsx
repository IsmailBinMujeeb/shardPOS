import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";

export function FAQsSections() {
  const faqItems = [
    {
      id: "item-1",
      question: "What is a restaurant POS system?",
      answer:
        "A restaurant POS system is the hardware and software restaurants use to take orders, track inventory, take payments and manage operations in the front and back of house. There are a lot of different POS systems on the market, but the two main categories are legacy systems—which store data locally, usually on proprietary hardware—and cloud-based systems, which store data in the cloud. The latter gives restaurant owners and managers a lot more flexibility and accessibility, which is why cloud-based systems are quickly gaining in popularity.",
    },
    {
      id: "item-2",
      question: "Why ShardPOS systems?",
      answer:
        "ShardPOS is more than just billing software. It’s a complete restaurant management solution designed to simplify operations, reduce wastage, and maximize profitability. From POS and Inventory to Payroll, CRM, and Finance — all modules are integrated into one platform so you don’t have to juggle multiple systems.",
    },
    {
      id: "item-3",
      question:
        "We are a small cafe,Restro and we want additional features so can we have modifications in the module?",
      answer:
        "Yes. ShardPOS is built to be scalable and customizable. For small outlets, you can start with the core POS + Inventory. As you grow, you can add CRM, Payroll, and more. If you need specific features, our team can discuss custom modifications.",
    },
    {
      id: "item-4",
      question: "Can i easily look up past purchases?/ Sales?",
      answer:
        "Absolutely. Our POS keeps a complete digital record of every transaction. You can quickly search by date, customer, bill number, or item to retrieve past sales and purchase history. This helps in auditing, analyzing repeat customers, and reconciling accounts.",
    },
    {
      id: "item-5",
      question:
        "Does Shard's restaurant point of sale work for hotel restaurants?",
      answer:
        "Yes, Shard's customizable solution lets you plug in your hotel PMS to your restaurant POS system and seamlessly manage multiple revenue centers. With ShardPOS, hotels can fully customize their floor plans to accurately reflect their hotel restaurant, monitor their entire business and offer guests charge-to-room options.",
    },
  ];

  return (
    <section className="py-16 md:py-24 relative z-10">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mt-4 text-balance">
            Discover quick and comprehensive answers to common questions about
            our platform, services, and features.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <Accordion
            type="single"
            collapsible
            className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0"
          >
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-dashed"
              >
                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-base">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="text-muted-foreground mt-6 px-8">
            Can't find what you're looking for? Contact our{" "}
            <Link to="#" className="text-primary font-medium hover:underline">
              customer support team
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
