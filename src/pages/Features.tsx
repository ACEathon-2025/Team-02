import { motion } from "framer-motion";
import { Brain, Shield, Leaf, Clock, Star, MapPin, Bell, CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";
import aiMatchingImage from "@/assets/ai-matching.jpg";
import environmentImage from "@/assets/environment-impact.jpg";

const Features = () => {
  const mainFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Smart Matching",
      description: "Our intelligent algorithm analyzes your schedule, route preferences, and compatibility factors to find the perfect carpool partners. Real-time optimization ensures you always have the best match.",
      image: aiMatchingImage,
      highlights: ["Route optimization", "Schedule compatibility", "User preferences", "Real-time updates"],
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Comprehensive safety features including verified student profiles, in-app emergency contacts, real-time trip tracking, and a trusted community rating system.",
      highlights: ["Verified profiles", "Emergency SOS", "Trip tracking", "Community ratings"],
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      description: "Track your personal contribution to reducing carbon emissions. See real-time stats on CO2 saved, trees equivalent planted, and your overall environmental impact.",
      image: environmentImage,
      highlights: ["Carbon tracking", "Impact dashboard", "Green rewards", "Community goals"],
    },
  ];

  const additionalFeatures = [
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Set recurring schedules or one-time rides. Automatic notifications keep everyone updated.",
    },
    {
      icon: Star,
      title: "Rating System",
      description: "Build trust through transparent ratings and reviews from fellow students.",
    },
    {
      icon: MapPin,
      title: "Route Optimization",
      description: "Smart routing minimizes detours and maximizes efficiency for all passengers.",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Get timely reminders for upcoming rides, match updates, and important messages.",
    },
    {
      icon: CreditCard,
      title: "Easy Cost Splitting",
      description: "Automated fare calculation and splitting with integrated payment tracking.",
    },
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
            Powerful Features for <span className="text-gradient-eco">Smart Carpooling</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Everything you need for safe, efficient, and eco-friendly campus commutes.
          </p>
        </motion.div>

        {/* Main Features */}
        <div className="space-y-24 mb-24">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="bg-gradient-eco p-4 rounded-xl w-fit mb-6">
                    <feature.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{feature.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center space-x-2">
                        <div className="h-2 w-2 bg-primary rounded-full" />
                        <span className="text-sm font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {feature.image && (
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="rounded-2xl shadow-eco w-full animate-scale-in"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">More Features You'll Love</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-eco transition-all duration-300 hover:-translate-y-2 border-primary/20 h-full">
                  <feature.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-hero rounded-3xl p-12 text-center shadow-eco"
        >
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Join 5,000+ Students Already Saving
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Experience the future of campus transportation today.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">65%</p>
              <p className="text-primary-foreground/90">Cost Reduction</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">40%</p>
              <p className="text-primary-foreground/90">Less Emissions</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">4.8★</p>
              <p className="text-primary-foreground/90">User Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;
