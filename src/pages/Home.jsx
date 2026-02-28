import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { animate, createTimeline, stagger } from 'animejs';
import { ArrowRight, Code2, Database, Cloud, Zap, Globe, Bot, Shield, Wrench, Mail, Phone, Download, ChevronRight, Star, Award, Target, Users, Briefcase, Sparkles, Languages, Gamepad2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockProjects, mockTechStack, mockServices, mockStats } from '../utils/mock';
import RoamingSnakes from '../components/RoamingSnakes';

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिंदी' },
  { value: 'es', label: 'Español' },
  { value: 'ar', label: 'العربية' },
];

const Home = () => {
  const { t, i18n } = useTranslation();
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const floatingRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    // Prevent animation from running twice
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    // Clear any existing code first
    const codeElement = document.getElementById('code-output');
    if (codeElement) {
      codeElement.innerHTML = '';
    }

    // Code typing animation
    const codeLines = [
      'const developer = {',
      '  name: "Anurag Pant",',
      '  role: "Full Stack Developer",',
      '  skills: [',
      '    "Angular", "React", "Next.js",',
      '    "Node.js", "Vue.js", "TypeScript"',
      '  ],',
      '  databases: ["MongoDB", "MySQL", "PostgreSQL"],',
      '  cloud: ["AWS", "Docker"],',
      '  passion: "Building scalable solutions ✨"',
      '};',
      '',
      'developer.build(); // 🚀'
    ];

    let lineIndex = 0;
    const typeCode = () => {
      if (lineIndex < codeLines.length) {
        const line = codeLines[lineIndex];
        const codeElement = document.getElementById('code-output');
        if (codeElement) {
          const lineDiv = document.createElement('div');
          lineDiv.className = 'code-line';
          lineDiv.style.opacity = '0';
          lineDiv.textContent = line || ' ';
          codeElement.appendChild(lineDiv);
          
          animate(lineDiv, {
            opacity: [0, 1],
            translateX: [-20, 0],
            duration: 400,
          });
        }
        lineIndex++;
        setTimeout(typeCode, 350);
      }
    };

    setTimeout(typeCode, 1000);

    // Animate code editor window
    animate('.code-window', {
      opacity: [0, 1],
      scale: [0.95, 1],
      duration: 800,
    });

    // Hero text animation with timeline
    const timeline = createTimeline({
      defaults: {
        duration: 800,
      }
    });

    timeline
      .add('.hero-badge', {
        opacity: [0, 1],
        translateY: [-30, 0],
      })
      .add('.hero-title span', {
        opacity: [0, 1],
        translateY: [50, 0],
        delay: stagger(100),
        duration: 1200,
      }, '-=400')
      .add('.hero-subtitle', {
        opacity: [0, 1],
        translateX: [-50, 0],
      }, '-=800')
      .add('.hero-badges .badge-item', {
        opacity: [0, 1],
        scale: [0.8, 1],
        delay: stagger(80),
        duration: 600,
      }, '-=600')
      .add('.hero-description', {
        opacity: [0, 1],
        translateY: [30, 0],
      }, '-=400')
      .add('.hero-buttons button', {
        opacity: [0, 1],
        scale: [0.9, 1],
        delay: stagger(100),
        duration: 600,
      }, '-=400')
      .add('.hero-contact', {
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
      }, '-=300');

    // Stats cards animation
    animate('.stat-card', {
      opacity: [0, 1],
      translateX: [50, 0],
      rotateZ: [5, 0],
      delay: stagger(100, {start: 400}),
      duration: 1000,
    });

    // Floating animation for decorative elements
    animate('.floating-element', {
      translateY: [-20, 20],
      duration: 3000,
      loop: true,
      alternate: true,
    });

  }, []);

  const handleCardHover = (e) => {
    animate(e.currentTarget, {
      scale: 1.05,
      translateY: -10,
      duration: 400,
    });
  };

  const handleCardLeave = (e) => {
    animate(e.currentTarget, {
      scale: 1,
      translateY: 0,
      duration: 400,
    });
  };

  const handleButtonHover = (e) => {
    animate(e.currentTarget, {
      scale: 1.08,
      duration: 300,
    });
  };

  const handleButtonLeave = (e) => {
    animate(e.currentTarget, {
      scale: 1,
      duration: 300,
    });
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const openEmail = () => {
    window.location.href = 'mailto:pantanurag1999@gmail.com?subject=Project Inquiry&body=Hi Anurag,%0D%0A%0D%0AI have a project in mind and would like to discuss it with you.';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50/30 to-pink-50/30 text-gray-900 overflow-hidden">
      <RoamingSnakes />
      <div className="relative z-10">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200/50 bg-white/70 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Anurag Pant
          </h1>
          <div className="flex items-center gap-3">
            <Button onClick={scrollToProjects} variant="ghost" className="text-sm hover:text-orange-500 transition-colors">
              {t('header.projects')}
            </Button>
            <Button 
              onClick={scrollToContact} 
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-sm shadow-lg"
            >
              {t('header.hireMe')}
            </Button>
            <Button asChild variant="ghost" size="sm" className="text-sm hover:text-orange-500 transition-colors">
              <Link to="/game">
                <Gamepad2 className="h-4 w-4 mr-1.5" /> {t('header.game')}
              </Link>
            </Button>
            <Select value={i18n.language} onValueChange={(value) => i18n.changeLanguage(value)}>
              <SelectTrigger className="w-[130px] h-9 border-gray-200 bg-white/80 text-sm">
                <Languages className="h-4 w-4 mr-1.5 text-orange-500" />
                <SelectValue placeholder="English" />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Animated Code Section */}
      <section className="pt-24 pb-12 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-orange-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="code-window bg-gray-950/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden">
            {/* Window header */}
            <div className="bg-gray-800/90 px-4 py-3 flex items-center gap-2 border-b border-gray-700/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="ml-4 text-sm text-gray-400 font-mono">developer.js</div>
              <div className="ml-auto flex items-center gap-2">
                <Code2 className="h-4 w-4 text-gray-500" />
              </div>
            </div>

            {/* Code content */}
            <div className="p-6 font-mono text-sm">
              <div className="flex gap-4">
                {/* Line numbers */}
                <div className="text-gray-600 select-none">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(num => (
                    <div key={num}>{num}</div>
                  ))}
                </div>

                {/* Code output */}
                <div id="code-output" className="flex-1">
                  {/* Lines will be added by animation */}
                </div>
              </div>

              {/* Cursor */}
              <div className="inline-block w-2 h-4 bg-orange-500 animate-pulse mt-1"></div>
            </div>

            {/* Terminal-like footer */}
            <div className="bg-gray-800/50 px-4 py-2 border-t border-gray-700/50">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span>Building amazing solutions...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating tech badges */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {['React', 'Angular', 'Next.js', 'Vue.js', 'Node.js', 'TypeScript', 'MongoDB', 'MySQL', 'AWS', 'Docker'].map((tech, idx) => (
              <Badge 
                key={tech}
                className="bg-gray-800/80 text-gray-300 border-gray-700 backdrop-blur-sm hover:bg-orange-500/20 hover:border-orange-500 transition-all"
                style={{
                  animation: `float ${2 + idx * 0.15}s ease-in-out infinite`,
                  animationDelay: `${idx * 0.08}s`
                }}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden" ref={heroRef}>
        {/* Animated decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-orange-300/40 to-pink-300/40 rounded-full blur-3xl floating-element"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-300/30 to-blue-300/30 rounded-full blur-3xl floating-element" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-br from-yellow-300/20 to-orange-300/20 rounded-full blur-3xl floating-element" style={{ animationDelay: '0.5s' }}></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full border border-orange-200 shadow-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700">{t('hero.badge')}</span>
                <Sparkles className="h-4 w-4 text-orange-500" />
              </div>
              
              <div className="hero-title">
                <h2 className="text-6xl md:text-7xl font-bold leading-tight mb-4">
                  <span className="inline-block">{t('hero.greeting')}</span>
                  <br />
                  <span className="inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">{t('hero.name')}</span>
                </h2>
                <p className="hero-subtitle text-2xl text-gray-600 font-medium">
                  {t('hero.role')}
                </p>
                <div className="hero-badges flex items-center gap-3 mt-3">
                  <Badge variant="outline" className="badge-item text-base py-1 px-3">Angular</Badge>
                  <Badge variant="outline" className="badge-item text-base py-1 px-3">React</Badge>
                  <Badge variant="outline" className="badge-item text-base py-1 px-3">Node</Badge>
                  <Badge variant="outline" className="badge-item text-base py-1 px-3">AWS</Badge>
                </div>
              </div>
              
              <p className="hero-description text-lg text-gray-600 leading-relaxed">
                {t('hero.description')}
              </p>
              
              <div className="hero-buttons flex flex-wrap gap-4 pt-4">
                <Button 
                  onClick={scrollToProjects} 
                  size="lg" 
                  onMouseEnter={handleButtonHover}
                  onMouseLeave={handleButtonLeave}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-2xl"
                >
                  {t('hero.viewProjects')} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  onClick={openEmail} 
                  size="lg" 
                  variant="outline" 
                  onMouseEnter={handleButtonHover}
                  onMouseLeave={handleButtonLeave}
                  className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50"
                >
                  <Mail className="mr-2 h-4 w-4" /> {t('hero.letsTalk')}
                </Button>
              </div>
              
              <div className="hero-contact flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-5 w-5 text-orange-500" />
                  <span className="text-sm">pantanurag1999@gmail.com</span>
                </div>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4" ref={statsRef}>
              {mockStats.map((stat, idx) => (
                <Card 
                  key={idx} 
                  className="stat-card bg-white/60 backdrop-blur-sm border-2 hover:border-orange-300 transition-all group cursor-pointer"
                  onMouseEnter={handleCardHover}
                  onMouseLeave={handleCardLeave}
                >
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Experience Badge */}
              <Card className="stat-card col-span-2 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 text-white border-0 shadow-2xl cursor-pointer"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardLeave}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-5xl font-bold mb-2">5+</div>
                      <div className="text-sm opacity-90">{t('stats.yearsExperience')}</div>
                    </div>
                    <Award className="h-16 w-16 opacity-30" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - always visible (no animation) */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="section-title visible text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{t('about.title')}</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('about.description')}
            </p>
          </div>
          
          <div className="cards-grid grid md:grid-cols-3 gap-6">
            {[
              { icon: <Target className="h-8 w-8" />, titleKey: 'about.performanceTitle', descKey: 'about.performanceDesc', color: 'from-orange-500 to-pink-500' },
              { icon: <Shield className="h-8 w-8" />, titleKey: 'about.secureTitle', descKey: 'about.secureDesc', color: 'from-purple-500 to-blue-500' },
              { icon: <Bot className="h-8 w-8" />, titleKey: 'about.aiTitle', descKey: 'about.aiDesc', color: 'from-green-500 to-teal-500' }
            ].map((item, idx) => (
              <Card 
                key={idx} 
                className="animate-card visible group border-2 hover:border-orange-300 cursor-pointer bg-white"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardLeave}
              >
                <CardContent className="pt-6 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white mb-4`}>
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{t(item.titleKey)}</h4>
                  <p className="text-gray-600">{t(item.descKey)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section - always visible (no animation) */}
      <section id="tech-stack" className="py-20 px-4 bg-gradient-to-br from-orange-50/50 to-pink-50/50">
        <div className="container mx-auto max-w-6xl">
          <h3 className="section-title visible text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{t('techStack.title')}</h3>
          <div className="tech-grid grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {mockTechStack.map((tech, idx) => (
              <Card 
                key={idx} 
                className="tech-item visible bg-white hover:shadow-2xl transition-all group border-2 hover:border-orange-300 cursor-pointer"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardLeave}
              >
                <CardContent className="pt-6 text-center">
                  <div className="mb-3 flex justify-center">{tech.icon}</div>
                  <div className="text-sm font-medium text-gray-700">{tech.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - always visible (no animation) */}
      <section id="projects" className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="section-title visible text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{t('projects.title')}</h3>
            <p className="text-lg text-gray-600">{t('projects.subtitle')}</p>
          </div>
          <div className="cards-grid grid md:grid-cols-2 gap-8">
            {mockProjects.map((project, idx) => {
              const projectTitle = t(`projects.list.${idx}.title`);
              const projectDescription = t(`projects.list.${idx}.description`);
              const impactList = t(`projects.list.${idx}.impact`, { returnObjects: true });
              const impactItems = Array.isArray(impactList) ? impactList : project.impact;
              return (
              <Card 
                key={idx} 
                className="animate-card visible group overflow-hidden border-2 hover:border-orange-300 cursor-pointer bg-white"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardLeave}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white">
                      {React.cloneElement(project.icon, { className: 'h-6 w-6' })}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl group-hover:text-orange-500 transition-colors mb-2">{projectTitle}</CardTitle>
                      <CardDescription className="text-gray-600">{projectDescription}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-orange-500 flex items-center gap-2">
                      <Star className="h-4 w-4 fill-orange-500" />
                      {t('projects.impact')}:
                    </div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {impactItems.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <ChevronRight className="h-4 w-4 mr-1 mt-0.5 text-orange-500 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs border-orange-200 text-orange-700 hover:bg-orange-50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );})}
          </div>
        </div>
      </section>

      {/* Services Section - always visible (no scroll animation) */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50/50 to-pink-50/50">
        <div className="container mx-auto max-w-6xl">
          <h3 className="section-title visible text-5xl font-bold mb-12 text-center bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{t('services.title')}</h3>
          <div className="cards-grid grid md:grid-cols-3 gap-6">
            {mockServices.map((service, idx) => (
              <Card 
                key={idx} 
                className="animate-card visible bg-white border-2 hover:border-orange-300 group cursor-pointer"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardLeave}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center mb-4">
                    {React.cloneElement(service.icon, { className: 'h-6 w-6 text-white' })}
                  </div>
                  <CardTitle className="text-lg group-hover:text-orange-500 transition-colors">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - always visible (no animation) */}
      <section id="contact" className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-4xl text-center">
          <div>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-white mb-6 shadow-2xl">
              <Mail className="h-10 w-10" />
            </div>
            <h3 className="section-title visible text-6xl font-bold mb-6">
              {t('contact.title')}
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                {t('contact.titleHighlight')}
              </span>
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('contact.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={openEmail} 
                size="lg" 
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-lg px-8 py-6 shadow-2xl"
              >
                <Mail className="mr-2 h-5 w-5" /> {t('contact.sayHi')}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 text-lg px-8 py-6" 
                asChild
              >
                <a href="tel:+919997166748">
                  <Phone className="mr-2 h-5 w-5" /> +91 999 716 6748
                </a>
              </Button>
            </div>
            <div className="text-gray-500 text-sm">
              pantanurag1999@gmail.com
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200/50 bg-gradient-to-r from-orange-50/50 to-pink-50/50">
        <div className="container mx-auto max-w-6xl text-center text-gray-600 text-sm">
          <p>{t('footer.copyright')}</p>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Home;
