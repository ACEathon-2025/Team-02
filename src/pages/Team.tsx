import { motion } from "framer-motion";
import { Linkedin, Mail, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Team = () => {
  const teamMembers = [
    {
      name: "Aditya",
      role: "Co-Founder & Lead Developer",
      bio: "Passionate about creating sustainable solutions for student transportation. Full-stack developer with expertise in MERN stack and AI algorithms.",
      avatar: "AD",
      skills: ["React", "Node.js", "AI/ML", "MongoDB"],
      social: {
        linkedin: "#",
        email: "aditya@campuscarpool.com",
        github: "#",
      },
    },
    {
      name: "Tarulata",
      role: "Co-Founder & Product Manager",
      bio: "Focused on user experience and product strategy. Committed to building features that make carpooling accessible and enjoyable for all students.",
      avatar: "TR",
      skills: ["Product Design", "UX/UI", "Strategy", "Marketing"],
      social: {
        linkedin: "#",
        email: "tarulata@campuscarpool.com",
        github: "#",
      },
    },
  ];

  const values = [
    {
      title: "Sustainability",
      description: "We're committed to reducing carbon emissions and building a greener future for campus communities.",
    },
    {
      title: "Community",
      description: "Building connections between students and fostering a sense of belonging through shared experiences.",
    },
    {
      title: "Innovation",
      description: "Using cutting-edge technology to solve real-world problems and improve student life.",
    },
    {
      title: "Accessibility",
      description: "Making affordable and eco-friendly transportation available to every student.",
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
            Meet the <span className="text-gradient-eco">Team</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Two passionate students on a mission to transform campus transportation and build a sustainable future.
          </p>
        </motion.div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 hover:shadow-eco transition-smooth border-primary/20 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="h-32 w-32 rounded-full bg-gradient-eco flex items-center justify-center text-primary-foreground text-4xl font-bold mb-6 animate-scale-in">
                    {member.avatar}
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{member.name}</h2>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{member.bio}</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <a href={member.social.linkedin} className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-smooth">
                      <Linkedin className="h-5 w-5 text-primary" />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-smooth">
                      <Mail className="h-5 w-5 text-primary" />
                    </a>
                    <a href={member.social.github} className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-smooth">
                      <Github className="h-5 w-5 text-primary" />
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <h2 className="text-3xl font-bold text-center mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Campus Carpool was born from our personal experience as students struggling with high transportation costs and witnessing the environmental impact of solo commuting.
              </p>
              <p>
                We noticed that 78% of students drive alone to campus, spending an average of ₹5,000 monthly on transportation. At the same time, we were concerned about the growing carbon footprint of our campus community.
              </p>
              <p>
                Combining our technical skills and passion for sustainability, we built Campus Carpool to make ridesharing easy, safe, and rewarding. Our AI-powered matching system has already helped thousands of students save money while reducing emissions by 40%.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-eco transition-smooth border-primary/20 h-full text-center">
                  <h3 className="text-xl font-bold mb-3 text-gradient-eco">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Join Us CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-hero rounded-3xl p-12 text-center shadow-eco"
        >
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Join Our Mission</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Interested in joining our team or partnering with us? We'd love to hear from you!
          </p>
          <Button size="lg" variant="secondary" className="text-lg font-semibold shadow-lg">
            Get in Touch
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Team;
