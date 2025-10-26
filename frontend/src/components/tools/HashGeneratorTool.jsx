import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const HashGeneratorTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState({
    md5: '',
    sha1: '',
    sha256: ''
  });
  const [copiedField, setCopiedField] = useState('');

  // Simple hash implementations for frontend
  const generateMD5 = async (text) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('MD5', data).catch(() => null);
    if (!hashBuffer) return 'MD5 not supported in this browser';
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const generateSHA1 = async (text) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-1', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const generateSHA256 = async (text) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const generateHashes = async () => {
    if (!input) {
      toast({
        title: 'Error',
        description: 'Please enter some text',
        variant: 'destructive'
      });
      return;
    }

    try {
      const md5Hash = await generateMD5(input);
      const sha1Hash = await generateSHA1(input);
      const sha256Hash = await generateSHA256(input);

      setHashes({
        md5: md5Hash,
        sha1: sha1Hash,
        sha256: sha256Hash
      });

      toast({
        title: 'Success',
        description: 'Hashes generated successfully'
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to generate hashes',
        variant: 'destructive'
      });
    }
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast({
      title: 'Copied!',
      description: `${field} copied to clipboard`
    });
    setTimeout(() => setCopiedField(''), 2000);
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
          <h1 className="text-3xl font-bold text-foreground">Hash Generator</h1>
          <p className="mt-2 text-muted-foreground">Generate MD5, SHA-1, and SHA-256 hashes</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Input Text</CardTitle>
              <CardDescription>Enter text to generate hashes</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter text here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[150px] font-mono"
              />
              <Button onClick={generateHashes} className="mt-4">Generate Hashes</Button>
            </CardContent>
          </Card>

          {(hashes.md5 || hashes.sha1 || hashes.sha256) && (
            <div className="grid grid-cols-1 gap-6">
              {hashes.sha256 && (
                <Card>
                  <CardHeader>
                    <CardTitle>SHA-256</CardTitle>
                    <CardDescription>256-bit hash (recommended)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="p-3 bg-muted rounded font-mono text-sm break-all">
                        {hashes.sha256}
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(hashes.sha256, 'SHA-256')}
                      >
                        {copiedField === 'SHA-256' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {hashes.sha1 && (
                <Card>
                  <CardHeader>
                    <CardTitle>SHA-1</CardTitle>
                    <CardDescription>160-bit hash</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="p-3 bg-muted rounded font-mono text-sm break-all">
                        {hashes.sha1}
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(hashes.sha1, 'SHA-1')}
                      >
                        {copiedField === 'SHA-1' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {hashes.md5 && hashes.md5 !== 'MD5 not supported in this browser' && (
                <Card>
                  <CardHeader>
                    <CardTitle>MD5</CardTitle>
                    <CardDescription>128-bit hash (legacy)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="p-3 bg-muted rounded font-mono text-sm break-all">
                        {hashes.md5}
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(hashes.md5, 'MD5')}
                      >
                        {copiedField === 'MD5' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HashGeneratorTool;