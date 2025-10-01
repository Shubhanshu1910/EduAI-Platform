import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Bot, BookOpen, Users, Zap, ArrowRight, Star } from 'lucide-react';

interface HeroSectionProps {
  onSectionChange: (section: string) => void;
}

export function HeroSection({ onSectionChange }: HeroSectionProps) {
  const features = [
    {
      icon: <Bot className="h-6 w-6" />,
      title: "AI-Powered Learning",
      description: "Get instant explanations and personalized help"
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Comprehensive Content",
      description: "From preschool to advanced programming"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "All Learning Levels",
      description: "Structured content for every age and skill level"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Interactive Experience",
      description: "Highlight text for instant AI explanations"
    }
  ];

  const subjects = [
    { name: "Python", color: "bg-blue-100 text-blue-700" },
    { name: "JavaScript", color: "bg-yellow-100 text-yellow-700" },
    { name: "Machine Learning", color: "bg-purple-100 text-purple-700" },
    { name: "Data Science", color: "bg-green-100 text-green-700" },
    { name: "Mathematics", color: "bg-red-100 text-red-700" },
    { name: "Computer Science", color: "bg-indigo-100 text-indigo-700" }
  ];

  return (
    <div className="space-y-12">
      {/* Main Hero */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="px-3 py-1">
                <Star className="h-3 w-3 mr-1" />
                AI-Powered Learning Platform
              </Badge>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Learn Smarter with AI
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl">
              From preschool to programming mastery - get personalized explanations, 
              interactive tutorials, and AI assistance for every learning journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => onSectionChange('ai-zone')} className="text-lg px-8">
                <Bot className="h-5 w-5 mr-2" />
                Try AI Assistant
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => onSectionChange('programming')}>
                Explore Courses
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1629360021730-3d258452c425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwb25saW5lJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc1OTIxODQ2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Students learning with AI technology"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4 text-primary">
                {feature.icon}
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Popular Subjects */}
      <section className="text-center space-y-6">
        <div>
          <h2>Popular Learning Paths</h2>
          <p className="text-muted-foreground">Choose from our most popular subjects and start learning today</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3">
          {subjects.map((subject, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className={`px-4 py-2 cursor-pointer hover:scale-105 transition-transform ${subject.color}`}
              onClick={() => onSectionChange('programming')}
            >
              {subject.name}
            </Badge>
          ))}
        </div>
      </section>

      {/* AI Feature Highlight */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-3xl p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjQyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="AI technology visualization"
              className="rounded-xl w-full h-auto"
            />
          </div>
          <div className="space-y-4">
            <h2>Like Having a Personal Tutor</h2>
            <p className="text-muted-foreground">
              Our AI assistant works just like Grammarly for learning. Simply highlight any text, 
              word, or concept you don't understand, and get instant explanations with examples 
              and related resources.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Instant explanations</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Real-world examples</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Related resources</span>
              </div>
            </div>
            <Button onClick={() => onSectionChange('ai-zone')}>
              Try AI Assistant
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}