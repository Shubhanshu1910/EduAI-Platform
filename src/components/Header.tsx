import React, { useState } from 'react';
import { Button } from './ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Moon, Sun, ChevronDown, Bot, User, Home } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  onSectionChange: (section: string) => void;
  currentSection: string;
}

export function Header({ theme, onThemeToggle, onSectionChange, currentSection }: HeaderProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Bot className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl">EduAI</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Button 
            variant="ghost" 
            onClick={() => onSectionChange('home')}
            className={currentSection === 'home' ? 'bg-accent' : ''}
          >
            <Home className="h-4 w-4 mr-2" />
            Home
          </Button>

          {/* School Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="ghost" className="flex items-center">
            School <ChevronDown className="ml-1 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="z-50">
          <DropdownMenuItem onClick={() => onSectionChange('preschool')}>
            Preschool (Class 1-4)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onSectionChange('middle-school')}>
            Middle School (Class 5-10)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onSectionChange('high-school')}>
            High School (Class 11-12)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

          {/* College Dropdown */}
          <DropdownMenu>      
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center">
                College <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onSectionChange('programming')}>
                Programming Languages
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSectionChange('computer-science')}>
                Computer Science
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSectionChange('ai-ml')}>
                AI & Machine Learning
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSectionChange('data-science')}>
                Data Science
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Resources Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center">
                Resources <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onSectionChange('articles')}>
                Articles
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSectionChange('case-studies')}>
                Case Studies
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSectionChange('updates')}>
                News & Updates
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* AI Zone */}
          <Button 
            variant="ghost" 
            onClick={() => onSectionChange('ai-zone')}
            className={currentSection === 'ai-zone' ? 'bg-accent' : ''}
          >
            <Bot className="h-4 w-4 mr-2" />
            AI Zone
          </Button>
        </nav>

        {/* Right side controls */}
        <div className="flex items-center space-x-4">
          {/* Theme toggle */}
          <Button variant="ghost" size="icon" onClick={onThemeToggle}>
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>

          {/* Login button */}
          <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Login to EduAI</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter your email" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Enter your password" />
                </div>
                <Button className="w-full" onClick={() => setIsLoginOpen(false)}>
                  Login
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account? <Button variant="link" className="p-0">Sign up</Button>
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}