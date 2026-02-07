"use client";

import { ArrowRight, Check, Instagram, Youtube, TrendingUp, Facebook, ShoppingBag } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionWrapper } from "@/components/section-wrapper";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const services = [
  {
    title: "Instagram Services",
    icon: Instagram,
    description:
      "Comprehensive Instagram growth solutions to boost your presence and engagement.",
    benefits: [
      "Real Instagram followers",
      "Likes and comments",
      "Story views",
      "Reels engagement",
      "Safe and secure delivery",
    ],
  },
  {
    title: "YouTube Services",
    icon: Youtube,
    description:
      "Grow your YouTube channel with subscribers, views, and watch time.",
    benefits: [
      "Real YouTube subscribers",
      "Video views",
      "Watch time hours",
      "Likes and comments",
      "Channel optimization support",
    ],
  },
  {
    title: "TikTok Services",
    icon: TrendingUp,
    description:
      "Increase your TikTok visibility with views, followers, and engagement.",
    benefits: [
      "TikTok followers",
      "Video views",
      "Likes and shares",
      "Profile views",
      "Trending support",
    ],
  },
  {
    title: "Facebook Services",
    icon: Facebook,
    description:
      "Boost your Facebook page with likes, followers, and post engagement.",
    benefits: [
      "Page likes",
      "Page followers",
      "Post likes and shares",
      "Video views",
      "Event responses",
    ],
  },
  {
    title: "Shopify Store Development",
    icon: ShoppingBag,
    description:
      "Professional ecommerce web shop development with full payment integration and custom web development solutions.",
    benefits: [
      "Complete ecommerce web shop setup",
      "Payment integration (PayPal, Stripe, etc.)",
      "Custom web development",
      "Store customization & design",
      "Product management system",
      "Secure checkout process",
    ],
  },
];

export default function ServicesPage() {
  return (
    <SectionWrapper className="pt-32">
      <div className="space-y-16">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="text-center space-y-4 max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground">
            Choose from our range of premium services including social media growth
            and ecommerce web development solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={service.title}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  "h-full hover:shadow-lg transition-shadow",
                  isEven ? "hover:border-primary/50" : "hover:border-[#3b82f6]/50"
                )}>
                  <CardHeader>
                    <div className={cn(
                      "w-16 h-16 rounded-xl flex items-center justify-center mb-4",
                      isEven ? "bg-primary/10" : "bg-[#3b82f6]/10"
                    )}>
                      <Icon className={cn(
                        "h-8 w-8",
                        isEven ? "text-primary" : "text-[#3b82f6]"
                      )} />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Benefits:</h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <LinkButton className="w-full" size="lg" href="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </LinkButton>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center space-y-4 bg-card rounded-2xl p-12 border border-border"
        >
          <h2 className="text-3xl font-bold">Need Help Choosing?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team is here to help you select the right service for your
            goals. Contact us for personalized recommendations.
          </p>
          <LinkButton size="lg" variant="outline" href="/contact">
            Contact Us
          </LinkButton>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
