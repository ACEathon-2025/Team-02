import { motion } from "framer-motion";
import { Code, Database, Brain, Shield, Zap, Cloud } from "lucide-react";
import { Card } from "@/components/ui/card";

const Technology = () => {
  const techStack = [
    {
      icon: Code,
      title: "MERN Stack",
      description: "MongoDB, Express.js, React, and Node.js power our robust full-stack application.",
      details: ["React for dynamic UI", "Node.js backend", "Express.js API", "MongoDB database"],
    },
    {
      icon: Brain,
      title: "AI Matching Algorithm",
      description: "Advanced machine learning algorithms analyze multiple factors for optimal carpool matching.",
      details: ["Route optimization", "Schedule compatibility", "User preferences", "Real-time learning"],
    },
    {
      icon: Shield,
      title: "Security First",
      description: "Enterprise-grade security with encryption, authentication, and data protection.",
      details: ["End-to-end encryption", "OAuth authentication", "Secure payments", "Data privacy"],
    },
  ];

  const aiFeatures = [
    {
      title: "Smart Route Matching",
      description: "Analyzes geographical data and traffic patterns to find optimal carpool routes.",
    },
    {
      title: "Schedule Compatibility",
      description: "Machine learning models predict schedule conflicts and suggest best matching times.",
    },
    {
      title: "Preference Learning",
      description: "System learns from user behavior to improve match quality over time.",
    },
    {
      title: "Real-time Optimization",
      description: "Continuously optimizes matches based on availability and changing circumstances.",
    },
  ];

  const additionalTech = [
    { icon: Database, title: "MongoDB", description: "Scalable NoSQL database for flexible data management" },
    { icon: Zap, title: "Real-time Updates", description: "WebSocket integration for instant notifications" },
    { icon: Cloud, title: "Cloud Infrastructure", description: "AWS/Azure hosting for reliability and scalability" },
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
            Powered by <span className="text-gradient-eco">Advanced Technology</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Built on the MERN stack with cutting-edge AI algorithms to deliver the best carpooling experience.
          </p>
        </motion.div>

        {/* Main Tech Stack */}
        <div className="space-y-16 mb-24">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center`}>
                <Card className={`p-8 border-primary/20 shadow-eco ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="bg-gradient-eco p-4 rounded-xl w-fit mb-6">
                    <tech.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{tech.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{tech.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {tech.details.map((detail) => (
                      <div key={detail} className="flex items-center space-x-2">
                        <div className="h-2 w-2 bg-primary rounded-full" />
                        <span className="text-sm font-medium">{detail}</span>
                      </div>
                    ))}
                  </div>
                </Card>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="bg-muted/30 rounded-2xl p-8 border border-primary/20">
                    <pre className="text-sm overflow-x-auto">
                      <code className="text-primary">
                        {index === 0 && `// MERN Stack Architecture
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(DB_URI);

// React Frontend
ReactDOM.render(<App />);`}
                        {index === 1 && `// AI Matching Algorithm
function findBestMatch(user) {
  const matches = analyzeRoutes();
  const scored = scoreCompatibility();
  return optimizeSelection(scored);
}

// Machine Learning
model.predict(userPreferences);`}
                        {index === 2 && `// Security Implementation
const encrypted = encrypt(data);
const verified = verifyJWT(token);

// OAuth Authentication
passport.authenticate('google');
bcrypt.hash(password, 10);`}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-3xl font-bold text-center mb-12">AI-Powered Matching Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-eco transition-smooth border-primary/20 h-full">
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Built with Modern Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {additionalTech.map((tech, index) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center hover:shadow-eco transition-smooth border-primary/20">
                  <tech.icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-bold mb-3">{tech.title}</h3>
                  <p className="text-muted-foreground">{tech.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-hero rounded-3xl p-12 text-center shadow-eco"
        >
          <h2 className="text-3xl font-bold text-primary-foreground mb-8">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">&lt;100ms</p>
              <p className="text-primary-foreground/90">Match Response Time</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">99.9%</p>
              <p className="text-primary-foreground/90">Uptime</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground mb-2">95%</p>
              <p className="text-primary-foreground/90">Match Accuracy</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Technology;
