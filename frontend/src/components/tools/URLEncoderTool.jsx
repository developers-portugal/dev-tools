import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const URLEncoderTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const encodeURL = () => {
    try {
      const encoded = encodeURIComponent(input);
      setOutput(encoded);
      toast({
        title: 'Encoded',
        description: 'URL encoded successfully'
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to encode URL',
        variant: 'destructive'
      });
    }
  };

  const decodeURL = () => {
    try {
      const decoded = decodeURIComponent(input);
      setOutput(decoded);
      toast({
        title: 'Decoded',
        description: 'URL decoded successfully'
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to decode URL',
        variant: 'destructive'
      });
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: 'Copied!',
      description: 'Text copied to clipboard'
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
          <h1 className="text-3xl font-bold text-foreground">URL Encoder/Decoder</h1>
          <p className="mt-2 text-muted-foreground">Encode and decode URLs and query parameters</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Input</CardTitle>
              <CardDescription>Enter text or URL to encode/decode</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter text or URL here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[150px] font-mono"
              />
              <div className="flex gap-3 mt-4">
                <Button onClick={encodeURL} className="flex-1">Encode URL</Button>
                <Button onClick={decodeURL} variant="outline" className="flex-1">Decode URL</Button>
              </div>
            </CardContent>
          </Card>

          {output && (
            <Card>
              <CardHeader>
                <CardTitle>Output</CardTitle>
                <CardDescription>Result</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Textarea
                    value={output}
                    readOnly
                    className="min-h-[150px] font-mono"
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

export default URLEncoderTool;