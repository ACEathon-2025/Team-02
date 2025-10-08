import { motion } from "framer-motion";
import { UserPlus, Search, Users, Car, CheckCircle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      number: "01",
      title: "Create Your Profile",
      description: "Sign up with your student email and complete your profile with preferences, schedule, and route details.",
      details: [
        "Verify your student identity",
        "Add your class schedule",
        "Set route preferences",
        "Choose ride preferences",
      ],
    },
    {
      icon: Search,
      number: "02",
      title: "Find Matches",
      description: "Our AI algorithm analyzes thousands of data points to find perfect carpool matches based on your schedule and route.",
      details: [
        "Smart route matching",
        "Schedule compatibility check",
        "Preference-based filtering",
        "Real-time availability",
      ],
    },
    {
      icon: Users,
      number: "03",
      title: "Connect & Plan",
      description: "Chat with potential carpool partners, discuss details, and finalize your regular schedule or one-time rides.",
      details: [
        "In-app messaging",
        "Schedule coordination",
        "Cost splitting agreement",
        "Safety verification",
      ],
    },
    {
      icon: Car,
      number: "04",
      title: "Start Carpooling",
      description: "Hit the road with your carpool group. Track rides, split costs automatically, and enjoy your commute together.",
      details: [
        "Live trip tracking",
        "Automated cost splitting",
        "Emergency support",
        "Rate your experience",
      ],
    },
  ];

  const benefits = [
    { icon: CheckCircle, text: "Save up to ₹5,000 per month on transportation" },
    { icon: CheckCircle, text: "Reduce your carbon footprint by 40%" },
    { icon: CheckCircle, text: "Make new friends and connections" },
    { icon: CheckCircle, text: "Stress-free commute with shared driving" },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="text-gradient-eco">Campus Carpool</span> Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Getting started is simple. Follow these four easy steps to begin your sustainable commute journey.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto mb-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                <Card className={`p-8 hover:shadow-eco transition-smooth border-primary/20 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-start space-x-6">
                    <div className="bg-gradient-eco p-4 rounded-xl">
                      <step.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="text-5xl font-bold text-primary/20 mb-2">{step.number}</div>
                      <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>
                      <ul className="space-y-2">
                        {step.details.map((detail) => (
                          <li key={detail} className="flex items-center space-x-2">
                            <ArrowRight className="h-4 w-4 text-primary" />
                            <span className="text-sm">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="h-full w-0.5 bg-gradient-to-b from-primary to-secondary" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-muted/30 rounded-3xl p-12 mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Why Students Love Campus Carpool</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.text}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <benefit.icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students already saving money and reducing their environmental impact.
          </p>
          <Link to="/get-started">
            <Button size="lg" className="bg-gradient-eco hover:opacity-90 shadow-eco text-lg group">
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default HowItWorks;
