import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Car, Users, DollarSign, Leaf, ArrowRight, CheckCircle, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-carpool.jpg";

const Home = () => {
  const stats = [
    { value: "₹5,000", label: "Avg. Monthly Savings", icon: DollarSign },
    { value: "78%", label: "Students Drive Alone", icon: TrendingDown },
    { value: "65%", label: "Cost Reduction", icon: CheckCircle },
    { value: "40%", label: "Emission Reduction", icon: Leaf },
  ];

  const features = [
    {
      icon: Users,
      title: "AI-Powered Matching",
      description: "Smart algorithm finds perfect carpool matches based on routes, schedules, and preferences.",
    },
    {
      icon: DollarSign,
      title: "Save Money",
      description: "Reduce transportation costs by up to 65% while splitting expenses with fellow students.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint by 40% and contribute to a sustainable campus environment.",
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Save Money, Save the Planet with{" "}
                <span className="text-gradient-eco">Campus Carpool</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Join thousands of students reducing transportation costs by 65% while cutting emissions. Smart, safe, and sustainable ridesharing for your campus commute.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/get-started">
                  <Button size="lg" className="bg-gradient-eco hover:opacity-90 shadow-eco text-lg group">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button size="lg" variant="outline" className="text-lg">
                    Learn How It Works
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative animate-float">
                <img
                  src={heroImage}
                  alt="Campus Carpool Concept"
                  className="rounded-2xl shadow-eco w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-card-custom border border-border">
                  <div className="flex items-center space-x-2">
                    <Car className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-2xl font-bold text-gradient-eco">5,000+</p>
                      <p className="text-sm text-muted-foreground">Active Students</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center hover:shadow-eco transition-smooth border-primary/20">
                  <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <p className="text-3xl font-bold text-gradient-eco mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Campus Commute Challenge</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With 78% of students driving alone to campus, transportation costs average ₹5,000 per month. This creates financial strain and contributes significantly to campus congestion and emissions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How Campus Carpool Helps</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform makes carpooling easy, safe, and beneficial for everyone involved.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 hover:shadow-eco transition-all duration-300 hover:-translate-y-2 border-primary/20 h-full">
                  <div className="bg-gradient-eco p-4 rounded-xl w-fit mb-6">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-hero rounded-3xl p-12 md:p-16 text-center shadow-eco"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Start Saving?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join our community of environmentally conscious students and start reducing your commute costs today.
            </p>
            <Link to="/get-started">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg font-semibold group shadow-lg"
              >
                Join Beta Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
