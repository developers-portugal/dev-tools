import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Copy, Check, AlertCircle } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const JSONFormatterTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutput(formatted);
      setError('');
      toast({
        title: 'Success',
        description: 'JSON formatted successfully'
      });
    } catch (err) {
      setError(err.message);
      setOutput('');
      toast({
        title: 'Invalid JSON',
        description: err.message,
        variant: 'destructive'
      });
    }
  };

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError('');
      toast({
        title: 'Success',
        description: 'JSON minified successfully'
      });
    } catch (err) {
      setError(err.message);
      setOutput('');
      toast({
        title: 'Invalid JSON',
        description: err.message,
        variant: 'destructive'
      });
    }
  };

  const validateJSON = () => {
    try {
      JSON.parse(input);
      setError('');
      toast({
        title: 'Valid JSON',
        description: 'Your JSON is valid!'
      });
    } catch (err) {
      setError(err.message);
      toast({
        title: 'Invalid JSON',
        description: err.message,
        variant: 'destructive'
      });
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: 'Copied!',
      description: 'JSON copied to clipboard'
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tools
          </Button>
          <h1 className="text-3xl font-bold text-foreground">JSON Formatter</h1>
          <p className="mt-2 text-muted-foreground">Format, validate, and minify JSON data</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Input JSON</CardTitle>
              <CardDescription>Paste your JSON here</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste JSON here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[200px] font-mono text-sm"
              />
              <div className="flex gap-3 mt-4">
                <Button onClick={formatJSON}>Format</Button>
                <Button onClick={minifyJSON} variant="outline">Minify</Button>
                <Button onClick={validateJSON} variant="outline">Validate</Button>
              </div>
            </CardContent>
          </Card>

          {error && (
            <Card className="border-destructive">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-semibold text-destructive">Error</p>
                    <p className="text-sm text-muted-foreground mt-1">{error}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {output && (
            <Card>
              <CardHeader>
                <CardTitle>Output</CardTitle>
                <CardDescription>Formatted JSON result</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Textarea
                    value={output}
                    readOnly
                    className="min-h-[200px] font-mono text-sm"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(output)}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default JSONFormatterTool;