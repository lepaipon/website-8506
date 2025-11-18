import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Brain, 
  Users, 
  TrendingUp, 
  Award, 
  CheckCircle, 
  Lightbulb,
  Database,
  Stethoscope,
  GraduationCap,
  HeartHandshake,
  Target,
  Shield,
  Sparkles,
  ArrowRight,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">AI Healthcare Tech</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('why-choose-us')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Why Us
            </button>
            <Button onClick={() => scrollToSection('contact')} size="sm">
              Contact Us
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-blue-950/20 dark:via-background dark:to-cyan-950/20" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                >
                  <Sparkles className="h-4 w-4" />
                  Transforming Healthcare Through Innovation
                </motion.div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  AI-Powered Healthcare Solutions & Workforce Excellence
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                  We bridge cutting-edge artificial intelligence with expert healthcare staffing to deliver transformative solutions that shape the future of healthcare.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => scrollToSection('services')} size="lg" className="text-base">
                  Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button onClick={() => scrollToSection('contact')} size="lg" variant="outline" className="text-base">
                  Contact Us
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-foreground">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-foreground">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/hero-ai-healthcare-SfoWu.png" 
                  alt="AI Healthcare Technology"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 lg:py-32 border-b border-border/40">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About AI Healthcare Tech
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are a pioneering company at the intersection of artificial intelligence and healthcare. 
              Our dual focus on cutting-edge technology solutions and professional workforce placement 
              enables us to deliver comprehensive, transformative services to healthcare organizations worldwide.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8">
                  <div className="rounded-2xl overflow-hidden mb-6">
                    <img 
                      src="/ai-technology-abstract-MGxzL.png" 
                      alt="AI Technology Solutions"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Technology Innovation</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We develop and implement advanced AI and machine learning solutions that revolutionize 
                    healthcare operations, enhance patient care, and drive operational efficiency through 
                    intelligent automation and data-driven insights.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8">
                  <div className="rounded-2xl overflow-hidden mb-6">
                    <img 
                      src="/healthcare-team-collaboration-Pwg9C.png" 
                      alt="Healthcare Team Collaboration"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Workforce Excellence</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Our healthcare work placement services connect skilled professionals with leading 
                    healthcare organizations. We provide comprehensive staffing solutions, career development 
                    support, and specialized training programs.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-32 border-b border-border/40">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive solutions tailored to transform your healthcare operations and workforce
            </p>
          </motion.div>

          <div className="space-y-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="p-3 rounded-xl bg-primary/10">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  AI & Technology Solutions
                </h3>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: Lightbulb,
                    title: "Machine Learning",
                    description: "Advanced ML models for predictive analytics, diagnostics, and personalized patient care"
                  },
                  {
                    icon: Brain,
                    title: "AI Development",
                    description: "Custom AI solutions designed for healthcare workflows, automation, and decision support"
                  },
                  {
                    icon: Stethoscope,
                    title: "Healthcare Tech Integration",
                    description: "Seamless integration of AI systems with existing healthcare infrastructure and EHR systems"
                  },
                  {
                    icon: Database,
                    title: "Data Analytics",
                    description: "Comprehensive data analysis and visualization for actionable healthcare insights"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-colors">
                      <CardContent className="p-6 space-y-4">
                        <div className="p-3 rounded-xl bg-primary/10 w-fit">
                          <service.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h4 className="text-lg font-semibold text-foreground">{service.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="p-3 rounded-xl bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Healthcare Work Placement
                </h3>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: HeartHandshake,
                    title: "Professional Staffing",
                    description: "Expert recruitment and placement of qualified healthcare professionals across all specialties"
                  },
                  {
                    icon: Target,
                    title: "Placement Services",
                    description: "Tailored matching of healthcare talent with organizations seeking specialized expertise"
                  },
                  {
                    icon: TrendingUp,
                    title: "Career Support",
                    description: "Comprehensive career counseling, mentorship, and professional development guidance"
                  },
                  {
                    icon: GraduationCap,
                    title: "Training Programs",
                    description: "Specialized training and certification programs to enhance healthcare workforce skills"
                  }
                ].map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-colors">
                      <CardContent className="p-6 space-y-4">
                        <div className="p-3 rounded-xl bg-primary/10 w-fit">
                          <service.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h4 className="text-lg font-semibold text-foreground">{service.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="py-20 lg:py-32 border-b border-border/40">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground">
              We deliver exceptional value through innovation, expertise, and unwavering commitment to excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Innovation First</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We stay at the forefront of AI and healthcare technology, continuously researching and 
                    implementing the latest innovations to keep our clients ahead of the curve.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Cutting-edge AI and ML technologies",
                      "Continuous research & development",
                      "Future-ready solutions"
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Deep Expertise</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Our team combines decades of experience in healthcare, AI development, and workforce management 
                    to deliver solutions that truly understand your needs.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Healthcare industry specialists",
                      "AI & ML engineering experts",
                      "HR & workforce professionals"
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Personalized Solutions</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Every client is unique. We take time to understand your specific challenges and goals, 
                    crafting customized solutions that deliver measurable results.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Tailored to your specific needs",
                      "Scalable and flexible approach",
                      "Dedicated account management"
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Proven Track Record</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    With hundreds of successful projects and satisfied clients, we have demonstrated our ability 
                    to deliver excellence consistently across all service areas.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "500+ successful projects delivered",
                      "98% client satisfaction rate",
                      "Industry-recognized excellence"
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-background to-cyan-500/5">
              <CardContent className="p-8">
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="/medical-workplace-modern-94sYJ.png" 
                    alt="Modern Medical Workplace"
                    className="w-full h-64 md:h-96 object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-32 border-b border-border/40">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Ready to Transform Your Healthcare Operations?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how our AI solutions and workforce services can help you achieve your goals. 
                Our team is ready to provide a personalized consultation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold text-foreground">Get In Touch</h3>
                      <p className="text-muted-foreground">
                        Contact us today for a free consultation and discover how we can help transform 
                        your healthcare organization.
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground mb-1">Email</div>
                            <a href="mailto:contact@aihealthcaretech.com" className="text-muted-foreground hover:text-primary transition-colors">
                              contact@aihealthcaretech.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground mb-1">Phone</div>
                            <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">
                              +1 (234) 567-890
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground mb-1">Location</div>
                            <p className="text-muted-foreground">
                              Serving healthcare organizations worldwide
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-foreground">Quick Contact</h3>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="your@email.com"
                          />
                        </div>
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                            Message
                          </label>
                          <textarea
                            id="message"
                            rows={4}
                            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                            placeholder="Tell us about your needs..."
                          />
                        </div>
                        <Button className="w-full" size="lg">
                          Send Message
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-muted/30 border-t border-border/40">
        <div className="container py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">AI Healthcare Tech</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Transforming healthcare through AI innovation and workforce excellence.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    AI & Technology
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Work Placement
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Training Programs
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Consulting
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('about')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('why-choose-us')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Why Choose Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </button>
                </li>
                <li>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="mailto:contact@aihealthcaretech.com" className="hover:text-foreground transition-colors">
                    contact@aihealthcaretech.com
                  </a>
                </li>
                <li>
                  <a href="tel:+1234567890" className="hover:text-foreground transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="pt-4">
                  <div className="text-sm text-muted-foreground">
                    Available 24/7 for support
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 AI Healthcare Tech. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
