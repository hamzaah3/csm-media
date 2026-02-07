"use client";

import { Target, Eye, TrendingUp, Shield } from "lucide-react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const values = [
  {
    title: "Our Mission",
    icon: Target,
    description:
      "To empower creators and businesses by providing reliable, high-quality social media growth services that help build authentic online presence and drive meaningful engagement.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    description:
      "To become the most trusted partner for social media growth, recognized for our commitment to quality, security, and exceptional customer service across all platforms.",
  },
  {
    title: "Growth Focus",
    icon: TrendingUp,
    description:
      "We understand that sustainable growth requires more than just numbers. We focus on delivering real engagement that helps you build a genuine community around your brand.",
  },
  {
    title: "Trust & Security",
    icon: Shield,
    description:
      "Your account security is our top priority. We use safe, platform-compliant methods to ensure your accounts remain secure while achieving your growth goals.",
  },
];

export default function AboutPage() {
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
            About Social Media Center
          </h1>
          <p className="text-xl text-muted-foreground">
            We're dedicated to helping you grow your digital presence with
            confidence and trust.
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto space-y-6 text-lg text-muted-foreground"
        >
          <p>
            Social Media Center was founded with a simple mission: to provide premium
            social media growth services that actually work. In an industry
            filled with promises, we focus on delivering real results through
            reliable methods and exceptional customer service.
          </p>
          <p>
            Our team understands the challenges of building an online presence
            in today's competitive social media landscape. Whether you're a
            content creator looking to grow your audience, a business building
            brand awareness, or an influencer expanding your reach, we're here
            to support your journey.
          </p>
          <p>
            What sets us apart is our commitment to quality, security, and
            transparency. We believe in building long-term relationships with
            our clients, not just processing orders. Every service we offer is
            designed with your account's safety and your growth goals in mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  "h-full",
                  index % 2 === 0 ? "hover:border-primary/50" : "hover:border-[#3b82f6]/50"
                )}>
                  <CardHeader>
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center mb-4",
                      index % 2 === 0 ? "bg-primary/10" : "bg-[#3b82f6]/10"
                    )}>
                      <Icon className={cn(
                        "h-6 w-6",
                        index % 2 === 0 ? "text-primary" : "text-[#3b82f6]"
                      )} />
                    </div>
                    <CardTitle className="text-2xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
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
          className="max-w-3xl mx-auto text-center space-y-4 bg-card rounded-2xl p-12 border border-border"
        >
          <h2 className="text-3xl font-bold">Join Thousands of Satisfied Clients</h2>
          <p className="text-muted-foreground">
            We're proud to have helped creators and businesses worldwide achieve
            their social media growth goals. Your success is our success.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
