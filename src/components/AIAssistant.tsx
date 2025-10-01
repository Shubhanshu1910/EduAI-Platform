import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Bot, Lightbulb, Code, HelpCircle, Sparkles } from 'lucide-react';

export function AIAssistant() {
  const [selectedText, setSelectedText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [codeInput, setCodeInput] = useState('');

  const handleExplainText = () => {
    if (!selectedText) return;
    
    // Mock AI explanation
    setExplanation(`Here's a simple explanation of "${selectedText}":
    
This concept means... [AI would provide a detailed, easy-to-understand explanation here with examples and related resources.]`);
  };

  const handleCodeHelp = () => {
    if (!codeInput) return;
    
    // Mock code assistance would go here
    alert('AI Code Helper: Analysis complete! Suggestions and explanations would appear here.');
  };

  const popularQueries = [
    'What is Machine Learning?',
    'Explain Python loops',
    'Database normalization',
    'React components',
    'Data structures'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Bot className="h-8 w-8 text-primary" />
          <h1>AI Learning Assistant</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Get instant explanations, code help, and personalized learning assistance powered by AI
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ask AI */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              Ask AI
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm mb-2">
                Highlight or type any concept you want explained:
              </label>
              <Textarea
                placeholder="Type or paste text you want explained in simpler terms..."
                value={selectedText}
                onChange={(e) => setSelectedText(e.target.value)}
                rows={3}
              />
            </div>
            <Button onClick={handleExplainText} disabled={!selectedText} className="w-full">
              <Sparkles className="h-4 w-4 mr-2" />
              Explain This
            </Button>
            
            {explanation && (
              <div className="mt-4 p-4 bg-accent rounded-lg">
                <h4 className="font-medium mb-2">AI Explanation:</h4>
                <p className="text-sm whitespace-pre-line">{explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Code Helper */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Code className="h-5 w-5 mr-2" />
              Code Helper
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm mb-2">
                Paste your code for AI analysis:
              </label>
              <Textarea
                placeholder="Paste your code here for hints, fixes, or explanations..."
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                rows={4}
                className="font-mono text-sm"
              />
            </div>
            <Button onClick={handleCodeHelp} disabled={!codeInput} className="w-full">
              <Bot className="h-4 w-4 mr-2" />
              Analyze Code
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quiz Generator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Lightbulb className="h-5 w-5 mr-2" />
            AI Quiz & Practice Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
  <label htmlFor="subject" className="block text-sm mb-2">
    Subject:
  </label>
  <select id="subject" className="w-full p-2 border rounded-md">
    <option value="">Select Subject</option>
    <option value="math">Mathematics</option>
    <option value="programming">Programming</option>
    <option value="science">Science</option>
    <option value="cs">Computer Science</option>
  </select>
</div>

<div>
  <label htmlFor="difficulty" className="block text-sm mb-2">
    Difficulty:
  </label>
  <select id="difficulty" className="w-full p-2 border rounded-md">
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
    <option value="advanced">Advanced</option>
  </select>
</div>

            <div className="flex items-end">
              <Button className="w-full">
                Generate Quiz
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Popular Queries */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularQueries.map((query, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => setSelectedText(query)}
              >
                {query}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}