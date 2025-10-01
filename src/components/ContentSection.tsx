import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BookOpen, 
  Code, 
  Brain, 
  Database, 
  Newspaper, 
  FileText,
  Users,
  GraduationCap,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';

interface ContentSectionProps {
  section: string;
}

export function ContentSection({ section }: ContentSectionProps) {
  const renderPreschool = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1>Preschool Learning (Class 1-4)</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fun and interactive learning for young minds with AI-powered explanations
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Basic Mathematics", icon: <BookOpen className="h-6 w-6" />, lessons: 25 },
          { title: "English & Reading", icon: <FileText className="h-6 w-6" />, lessons: 30 },
          { title: "Science for Kids", icon: <Brain className="h-6 w-6" />, lessons: 20 },
          { title: "Fun Activities", icon: <Star className="h-6 w-6" />, lessons: 15 },
          { title: "Drawing & Art", icon: <Users className="h-6 w-6" />, lessons: 18 },
          { title: "Basic Computer", icon: <Code className="h-6 w-6" />, lessons: 12 }
        ].map((subject, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="text-primary">{subject.icon}</div>
                <span>{subject.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary">{subject.lessons} Lessons</Badge>
                <Badge variant="outline">Beginner</Badge>
              </div>
              <Button className="w-full">Start Learning</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProgramming = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1>Programming Languages</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Master programming languages with AI-powered code assistance and explanations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {[
            { 
              name: "Python", 
              description: "Perfect for beginners and data science",
              level: "Beginner to Advanced",
              duration: "6 weeks",
              students: "2.5k+ students"
            },
            { 
              name: "JavaScript", 
              description: "Essential for web development",
              level: "Beginner to Advanced", 
              duration: "8 weeks",
              students: "3.2k+ students"
            },
            { 
              name: "Java", 
              description: "Enterprise applications and Android",
              level: "Intermediate",
              duration: "10 weeks", 
              students: "1.8k+ students"
            },
            { 
              name: "C++", 
              description: "System programming and competitive coding",
              level: "Advanced",
              duration: "12 weeks",
              students: "950+ students"
            }
          ].map((lang, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-xl mb-2">{lang.name}</h3>
                    <p className="text-muted-foreground">{lang.description}</p>
                  </div>
                  <Badge variant="secondary">{lang.level}</Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {lang.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {lang.students}
                  </div>
                </div>
                <Button className="w-full">
                  Start Course
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
            <CardContent className="p-6">
              <h3 className="font-bold mb-4">AI Code Helper Features</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Real-time error detection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Code optimization suggestions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Instant explanations for complex code</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Algorithm and data structure help</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <ImageWithFallback
            src="https://images.unsplash.com/photo-1654375408506-382720d3e05f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBjb21wdXRlciUyMHNjaWVuY2V8ZW58MXx8fHwxNzU5MjE4NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Programming and code"
            className="rounded-xl w-full h-auto shadow-lg"
          />
        </div>
      </div>
    </div>
  );

  const renderComputerScience = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1>Computer Science Subjects</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Deep dive into core computer science concepts with AI-powered learning assistance
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { 
            title: "Database Management (DBMS)", 
            icon: <Database className="h-6 w-6" />,
            topics: ["SQL", "Normalization", "Indexing", "Transactions"],
            level: "Intermediate"
          },
          { 
            title: "Operating Systems", 
            icon: <Brain className="h-6 w-6" />,
            topics: ["Process Management", "Memory", "File Systems", "Scheduling"],
            level: "Intermediate"
          },
          { 
            title: "Data Structures", 
            icon: <Code className="h-6 w-6" />,
            topics: ["Arrays", "Linked Lists", "Trees", "Graphs"],
            level: "Beginner"
          },
          { 
            title: "Algorithms", 
            icon: <Brain className="h-6 w-6" />,
            topics: ["Sorting", "Searching", "Dynamic Programming", "Greedy"],
            level: "Advanced"
          }
        ].map((subject, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="text-primary">{subject.icon}</div>
                <span>{subject.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Badge variant="outline">{subject.level}</Badge>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Key Topics:</p>
                  <div className="flex flex-wrap gap-1">
                    {subject.topics.map((topic, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button className="w-full">Explore Subject</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderArticles = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1>Learning Articles</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          In-depth articles and tutorials on various subjects with AI explanations
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "Introduction to Machine Learning",
            excerpt: "Learn the fundamentals of ML algorithms and applications",
            readTime: "8 min read",
            category: "AI/ML"
          },
          {
            title: "React Best Practices 2024",
            excerpt: "Modern React development patterns and techniques",
            readTime: "12 min read",
            category: "Web Dev"
          },
          {
            title: "Database Design Principles",
            excerpt: "Essential concepts for effective database design",
            readTime: "15 min read",
            category: "Database"
          },
          {
            title: "Python for Data Science",
            excerpt: "Complete guide to using Python for data analysis",
            readTime: "20 min read",
            category: "Data Science"
          },
          {
            title: "System Design Fundamentals",
            excerpt: "Building scalable and reliable distributed systems",
            readTime: "25 min read",
            category: "System Design"
          },
          {
            title: "Cybersecurity Basics",
            excerpt: "Essential security concepts every developer should know",
            readTime: "10 min read",
            category: "Security"
          }
        ].map((article, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{article.category}</Badge>
                  <span className="text-xs text-muted-foreground">{article.readTime}</span>
                </div>
                <h3 className="font-semibold">{article.title}</h3>
                <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                <Button variant="outline" className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Read Article
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const sectionMap = {
    'preschool': renderPreschool,
    'middle-school': () => renderPreschool(), // Reuse for demo
    'high-school': () => renderPreschool(), // Reuse for demo
    'programming': renderProgramming,
    'computer-science': renderComputerScience,
    'ai-ml': () => renderComputerScience(), // Reuse for demo
    'data-science': () => renderComputerScience(), // Reuse for demo
    'articles': renderArticles,
    'case-studies': () => renderArticles(), // Reuse for demo
    'updates': () => renderArticles() // Reuse for demo
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {sectionMap[section as keyof typeof sectionMap]?.() || (
        <div className="text-center py-12">
          <h2>Content Coming Soon</h2>
          <p className="text-muted-foreground">This section is being developed.</p>
        </div>
      )}
    </div>
  );
}