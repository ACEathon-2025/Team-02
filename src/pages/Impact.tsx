import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, DollarSign, Users, TrendingUp, TreePine, Car } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import environmentImage from "@/assets/environment-impact.jpg";

const Impact = () => {
  const [distance, setDistance] = useState("20");
  const [daysPerWeek, setDaysPerWeek] = useState("5");

  // Calculations
  const calculateSavings = () => {
    const km = parseInt(distance) || 0;
    const days = parseInt(daysPerWeek) || 0;
    const monthlyKm = km * 2 * days * 4; // Round trip * days * weeks
    const fuelCostPer100km = 800; // ₹800 per 100km average
    const monthlyCost = (monthlyKm / 100) * fuelCostPer100km;
    const carpoolSavings = monthlyCost * 0.65; // 65% savings
    return {
      monthlySavings: Math.round(carpoolSavings),
      yearlySavings: Math.round(carpoolSavings * 12),
      co2Reduced: Math.round(monthlyKm * 0.12), // 120g CO2 per km
    };
  };

  const savings = calculateSavings();

  const globalStats = [
    { icon: Users, value: "5,000+", label: "Active Students", color: "text-primary" },
    { icon: DollarSign, value: "₹2.5Cr+", label: "Money Saved", color: "text-primary" },
    { icon: Leaf, value: "120 tons", label: "CO2 Reduced", color: "text-primary" },
    { icon: Car, value: "25,000+", label: "Rides Completed", color: "text-primary" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Engineering Student",
      text: "Campus Carpool helped me save over ₹4,000 per month! Plus, I made amazing friends during my commute.",
      avatar: "PS",
    },
    {
      name: "Rahul Mehta",
      role: "MBA Student",
      text: "The AI matching is incredibly accurate. I found the perfect carpool group on my first try!",
      avatar: "RM",
    },
    {
      name: "Ananya Singh",
      role: "Medical Student",
      text: "Knowing I'm reducing my carbon footprint while saving money feels great. Win-win!",
      avatar: "AS",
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
            Our <span className="text-gradient-eco">Environmental Impact</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Together, we're creating a sustainable future one carpool at a time.
          </p>
        </motion.div>

        {/* Global Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {globalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-eco transition-smooth border-primary/20">
                <stat.icon className={`h-10 w-10 mx-auto mb-4 ${stat.color}`} />
                <p className="text-3xl font-bold text-gradient-eco mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Savings Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <h2 className="text-3xl font-bold text-center mb-8">Calculate Your Impact</h2>
            <div className="max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium mb-2">Distance to Campus (km)</label>
                  <Input
                    type="number"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="20"
                    className="text-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Days per Week</label>
                  <Input
                    type="number"
                    value={daysPerWeek}
                    onChange={(e) => setDaysPerWeek(e.target.value)}
                    placeholder="5"
                    className="text-lg"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 p-6 bg-card rounded-xl shadow-card-custom">
                <div className="text-center">
                  <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold text-gradient-eco mb-1">₹{savings.monthlySavings}</p>
                  <p className="text-sm text-muted-foreground">Monthly Savings</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold text-gradient-eco mb-1">₹{savings.yearlySavings}</p>
                  <p className="text-sm text-muted-foreground">Yearly Savings</p>
                </div>
                <div className="text-center">
                  <TreePine className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold text-gradient-eco mb-1">{savings.co2Reduced}kg</p>
                  <p className="text-sm text-muted-foreground">CO2 Reduced/Month</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Environmental Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <div>
            <h2 className="text-3xl font-bold mb-6">Making a Real Difference</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Every carpool ride contributes to a healthier planet. By sharing rides, our community has collectively reduced carbon emissions equivalent to planting thousands of trees.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Leaf className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">40% Emission Reduction</h4>
                  <p className="text-muted-foreground">Each carpool reduces individual carbon footprint significantly</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Car className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Less Traffic Congestion</h4>
                  <p className="text-muted-foreground">Fewer cars on campus mean better parking and less congestion</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Community Building</h4>
                  <p className="text-muted-foreground">Connect with fellow students and build lasting friendships</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <img
              src={environmentImage}
              alt="Environmental Impact"
              className="rounded-2xl shadow-eco w-full animate-scale-in"
            />
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">What Students Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-eco transition-smooth border-primary/20 h-full">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-eco flex items-center justify-center text-primary-foreground font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">{testimonial.text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Impact;
