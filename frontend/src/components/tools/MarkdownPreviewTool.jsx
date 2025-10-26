import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';
import { marked } from 'marked';

const MarkdownPreviewTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [markdown, setMarkdown] = useState('# Welcome to Markdown Preview\n\nStart typing markdown on the left to see the preview on the right.\n\n## Features\n\n- **Bold text**\n- *Italic text*\n- [Links](https://example.com)\n- `Code`\n\n```javascript\nconst greeting = "Hello World";\nconsole.log(greeting);\n```\n\n> Blockquotes work too!');
  const [html, setHtml] = useState('');

  useEffect(() => {
    const renderMarkdown = async () => {
      try {
        const rendered = await marked(markdown);
        setHtml(rendered);
      } catch (err) {
        toast({
          title: 'Error',
          description: 'Failed to render markdown',
          variant: 'destructive'
        });
      }
    };
    renderMarkdown();
  }, [markdown, toast]);

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tools
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Markdown Preview</h1>
          <p className="mt-2 text-muted-foreground">Live markdown editor with preview</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle>Editor</CardTitle>
              <CardDescription>Write your markdown here</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="h-full font-mono text-sm resize-none"
                placeholder="Type markdown here..."
              />
            </CardContent>
          </Card>

          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Live preview of your markdown</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              <div 
                className="prose dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default MarkdownPreviewTool;