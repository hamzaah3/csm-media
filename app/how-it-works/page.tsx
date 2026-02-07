"use client";

import { Search, FileText, Rocket, CheckCircle } from "lucide-react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const steps = [
  {
    number: "01",
    title: "Choose Service",
    description:
      "Browse our range of services and select the one that matches your growth goals. Whether you need Instagram followers, YouTube subscribers, TikTok views, or Facebook engagement, we have you covered.",
    icon: Search,
  },
  {
    number: "02",
    title: "Submit Order",
    description:
      "Fill out our simple order form with your account details and desired package. Our secure system ensures your information is protected throughout the process.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Growth Delivered",
    description:
      "Sit back and watch your social media presence grow. We deliver results quickly and safely, keeping you updated throughout the process. Most orders start within hours.",
    icon: Rocket,
  },
  {
    number: "04",
    title: "Track Results",
    description:
      "Monitor your growth and engagement in real-time. Our services are designed to provide sustainable results that help you build a genuine online presence.",
    icon: CheckCircle,
  },
];

export default function HowItWorksPage() {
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
            How It Works
          </h1>
          <p className="text-xl text-muted-foreground">
            Getting started is simple. Follow these four easy steps to begin
            growing your social media presence.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={step.number}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div
                    className={`flex flex-col ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={cn(
                          "w-16 h-16 rounded-xl flex items-center justify-center",
                          index % 2 === 0 ? "bg-primary/10" : "bg-[#3b82f6]/10"
                        )}>
                          <Icon className={cn(
                            "h-8 w-8",
                            index % 2 === 0 ? "text-primary" : "text-[#3b82f6]"
                          )} />
                        </div>
                        <span className="text-4xl font-bold text-muted-foreground">
                          {step.number}
                        </span>
                      </div>
                      <h2 className="text-3xl font-bold mb-4">{step.title}</h2>
                      <p className="text-lg text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <div className="flex-1 bg-primary/5 p-8 md:p-12 flex items-center justify-center">
                      <div className="w-full h-64 rounded-lg bg-background border border-border flex items-center justify-center">
                        <Icon className="h-24 w-24 text-primary/20" />
                      </div>
                    </div>
                  </div>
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
          className="text-center space-y-6 bg-card rounded-2xl p-12 border border-border"
        >
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied clients who trust Social Media Center for their
            social media growth. Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <LinkButton size="lg" href="/services">
              View Services
            </LinkButton>
            <LinkButton size="lg" variant="outline" href="/contact">
              Contact Us
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
