import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Sun, Moon, Binary, Palette, StickyNote, Fingerprint, FileJson, Link, KeyRound, Hash, Clock, FileText, Regex } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const tools = [
    {
      id: 'base64',
      title: 'Base64 Encoder/Decoder',
      description: 'Encode and decode text to Base64, or convert images to Base64 strings',
      icon: Binary,
      path: '/base64',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'color-picker',
      title: 'Color Picker',
      description: 'Pick colors and get HEX, RGB, and HSL values instantly',
      icon: Palette,
      path: '/color-picker',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'notes',
      title: 'Offline Notes',
      description: 'Create and manage notes stored securely in your browser',
      icon: StickyNote,
      path: '/notes',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'uuid',
      title: 'UUID Generator',
      description: 'Generate random UUIDs (v4) for your development needs',
      icon: Fingerprint,
      path: '/uuid',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'json',
      title: 'JSON Formatter',
      description: 'Format, validate, and minify JSON data',
      icon: FileJson,
      path: '/json-formatter',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      id: 'url',
      title: 'URL Encoder/Decoder',
      description: 'Encode and decode URLs and query parameters',
      icon: Link,
      path: '/url-encoder',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 'jwt',
      title: 'JWT Decoder',
      description: 'Decode and inspect JSON Web Tokens',
      icon: KeyRound,
      path: '/jwt-decoder',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'hash',
      title: 'Hash Generator',
      description: 'Generate MD5, SHA-1, and SHA-256 hashes',
      icon: Hash,
      path: '/hash-generator',
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 'timestamp',
      title: 'Timestamp Converter',
      description: 'Convert between Unix timestamps and human-readable dates',
      icon: Clock,
      path: '/timestamp-converter',
      color: 'from-teal-500 to-teal-600'
    },
    {
      id: 'markdown',
      title: 'Markdown Preview',
      description: 'Live markdown editor with real-time preview',
      icon: FileText,
      path: '/markdown-preview',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 'regex',
      title: 'Regex Tester',
      description: 'Test regular expressions with live matching',
      icon: Regex,
      path: '/regex-tester',
      color: 'from-violet-500 to-violet-600'
    }
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Developer Tools</h1>
            <p className="mt-2 text-muted-foreground">Essential utilities for developers</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.id}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 hover:border-primary"
                onClick={() => navigate(tool.path)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${tool.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <CardTitle className="mt-4 group-hover:text-primary transition-colors">
                    {tool.title}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Open Tool
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>Developer Tools Suite - All tools work offline and data stays in your browser</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
