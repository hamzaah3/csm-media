"use client";

import { ArrowRight, Check, Instagram, Youtube, Facebook, Twitter, TrendingUp, Shield, Zap, HeadphonesIcon, ShoppingBag } from "lucide-react";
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
    title: "Instagram Growth",
    description: "Real followers, likes, and engagement for your Instagram account.",
    icon: Instagram,
  },
  {
    title: "YouTube Growth",
    description: "Subscribers, views, and watch time to boost your channel.",
    icon: Youtube,
  },
  {
    title: "TikTok Growth",
    description: "Increase views, followers, and engagement on TikTok.",
    icon: TrendingUp,
  },
  {
    title: "Facebook Growth",
    description: "Page likes, followers, and post engagement.",
    icon: Facebook,
  },
  {
    title: "Shopify Store Development",
    description: "Ecommerce web shop with payment integration and custom development.",
    icon: ShoppingBag,
  },
];

const platforms = [
  { name: "Instagram", icon: Instagram },
  { name: "YouTube", icon: Youtube },
  { name: "TikTok", icon: TrendingUp },
  { name: "Facebook", icon: Facebook },
  { name: "Twitter/X", icon: Twitter },
];

const whyChooseUs = [
  {
    title: "Fast Delivery",
    description: "Get results within hours, not days.",
    icon: Zap,
  },
  {
    title: "Premium Quality",
    description: "High-quality engagement from real accounts.",
    icon: Shield,
  },
  {
    title: "24/7 Support",
    description: "Our team is always here to help you.",
    icon: HeadphonesIcon,
  },
  {
    title: "Secure & Safe",
    description: "Your account security is our top priority.",
    icon: Shield,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator",
    content:
      "Social Media Center helped me grow my Instagram from 2K to 50K followers in just 3 months. The quality is outstanding!",
  },
  {
    name: "Michael Rodriguez",
    role: "Business Owner",
    content:
      "As a small business owner, growing our social presence was crucial. Social Media Center delivered exactly what they promised.",
  },
  {
    name: "Emma Thompson",
    role: "YouTuber",
    content:
      "The YouTube subscriber growth service is incredible. Real, engaged subscribers that actually watch my content.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper className="pt-32 pb-16">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#fbbf24] bg-clip-text text-transparent">
              Grow Your Social Media
            </span>
            <span className="block text-primary mt-2 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]">Presence with Confidence</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium growth services for Instagram, YouTube, TikTok, and Facebook.
            Trusted by creators and businesses worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <LinkButton size="lg" href="/services">
              Explore Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
            <LinkButton size="lg" variant="outline" href="/contact">
              Get Started
            </LinkButton>
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Value Proposition */}
      <SectionWrapper className="bg-card">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Professional Growth Services
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide reliable, high-quality social media growth services that
            help you build a strong online presence. Our platform-optimized
            approach ensures sustainable growth for your accounts.
          </p>
        </motion.div>
      </SectionWrapper>

      {/* Services Overview */}
      <SectionWrapper>
        <div className="space-y-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive growth solutions for all major social media platforms
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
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
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center">
            <LinkButton size="lg" variant="outline" href="/services">
              View All Services
            </LinkButton>
          </div>
        </div>
      </SectionWrapper>

      {/* Platform Icons */}
      <SectionWrapper className="bg-card">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Trusted Across All Platforms
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {platforms.map((platform, index) => {
              const Icon = platform.icon;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={platform.name}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className={cn(
                    "p-4 rounded-xl bg-background transition-all",
                    isEven 
                      ? "group-hover:bg-primary/10 group-hover:border-2 group-hover:border-primary/30"
                      : "group-hover:bg-[#3b82f6]/10 group-hover:border-2 group-hover:border-[#3b82f6]/30"
                  )}>
                    <Icon className={cn(
                      "h-8 w-8 text-muted-foreground transition-colors",
                      isEven ? "group-hover:text-primary" : "group-hover:text-[#3b82f6]"
                    )} />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {platform.name}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper>
        <div className="space-y-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering exceptional results with every order
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={feature.title}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={cn(
                    "h-full text-center",
                    isEven ? "hover:border-primary/50" : "hover:border-[#3b82f6]/50"
                  )}>
                    <CardHeader>
                      <div className={cn(
                        "w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4",
                        isEven ? "bg-primary/10" : "bg-[#3b82f6]/10"
                      )}>
                        <Icon className={cn(
                          "h-6 w-6",
                          isEven ? "text-primary" : "text-[#3b82f6]"
                        )} />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="bg-card">
        <div className="space-y-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by creators and businesses worldwide
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>
                    <CardDescription className="text-base">
                      {testimonial.content}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper>
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto text-center space-y-8 bg-card rounded-2xl p-12 border border-border"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Grow Your Social Media?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of satisfied clients who trust Social Media Center for their
            social media growth needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <LinkButton size="lg" href="/contact">
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
            <LinkButton size="lg" variant="outline" href="/services">
              View Services
            </LinkButton>
          </div>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
