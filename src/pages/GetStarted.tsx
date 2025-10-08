import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Smartphone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const GetStarted = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    university: "",
    agreeTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      toast({
        title: "Terms Required",
        description: "Please agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Welcome to Campus Carpool! 🎉",
      description: "Check your email for next steps to complete your registration.",
    });
    setFormData({ name: "", email: "", university: "", agreeTerms: false });
  };

  const features = [
    "Instant access to AI-powered carpool matching",
    "Connect with verified students from your campus",
    "Save up to 65% on transportation costs",
    "Track your environmental impact in real-time",
    "Safe and secure with verified profiles",
    "No credit card required for beta access",
  ];

  const steps = [
    { number: "1", text: "Sign up with your student email" },
    { number: "2", text: "Complete your profile and preferences" },
    { number: "3", text: "Get matched with perfect carpool partners" },
    { number: "4", text: "Start saving money and the planet" },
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
            Join <span className="text-gradient-eco">Campus Carpool</span> Beta
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Be among the first to experience smart, sustainable carpooling. Sign up now and start saving today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Sign Up Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-8 border-primary/20 shadow-eco">
              <h2 className="text-2xl font-bold mb-6">Create Your Account</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Student Email</label>
                  <Input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@university.edu"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Use your official university email</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">University/College</label>
                  <Input
                    required
                    value={formData.university}
                    onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                    placeholder="Mumbai University"
                  />
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeTerms}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, agreeTerms: checked as boolean })
                    }
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
                    I agree to the Terms of Service and Privacy Policy. I understand this is a beta version
                    and some features may be under development.
                  </label>
                </div>
                <Button type="submit" size="lg" className="w-full bg-gradient-eco hover:opacity-90 shadow-eco group">
                  Join Beta Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
              <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                  <p className="font-semibold">Mobile App Coming Soon!</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Beta users will get early access to our iOS and Android apps when they launch.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Features & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {/* What You Get */}
            <Card className="p-8 border-primary/20">
              <h3 className="text-xl font-bold mb-6">What You Get with Beta Access</h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>

            {/* How It Works Steps */}
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <h3 className="text-xl font-bold mb-6">Getting Started is Easy</h3>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    <div className="h-10 w-10 rounded-full bg-gradient-eco flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                      {step.number}
                    </div>
                    <p className="text-muted-foreground">{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Stats */}
            <Card className="p-8 bg-gradient-hero border-primary/20 shadow-eco">
              <h3 className="text-xl font-bold text-primary-foreground mb-6">Join Our Community</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-foreground mb-1">5,000+</p>
                  <p className="text-sm text-primary-foreground/90">Active Beta Users</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-foreground mb-1">₹3,500</p>
                  <p className="text-sm text-primary-foreground/90">Avg. Monthly Savings</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
