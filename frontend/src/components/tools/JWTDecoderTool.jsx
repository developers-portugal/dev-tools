import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Copy, Check, AlertCircle } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const JWTDecoderTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [token, setToken] = useState('');
  const [header, setHeader] = useState('');
  const [payload, setPayload] = useState('');
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState('');

  const decodeJWT = () => {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format');
      }

      const decodedHeader = JSON.parse(atob(parts[0]));
      const decodedPayload = JSON.parse(atob(parts[1]));

      setHeader(JSON.stringify(decodedHeader, null, 2));
      setPayload(JSON.stringify(decodedPayload, null, 2));
      setError('');
      toast({
        title: 'Success',
        description: 'JWT decoded successfully'
      });
    } catch (err) {
      setError(err.message);
      setHeader('');
      setPayload('');
      toast({
        title: 'Invalid JWT',
        description: err.message,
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
          <h1 className="text-3xl font-bold text-foreground">JWT Decoder</h1>
          <p className="mt-2 text-muted-foreground">Decode and inspect JSON Web Tokens</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>JWT Token</CardTitle>
              <CardDescription>Paste your JWT token here</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="min-h-[120px] font-mono text-sm"
              />
              <Button onClick={decodeJWT} className="mt-4">Decode JWT</Button>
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

          {header && (
            <Card>
              <CardHeader>
                <CardTitle>Header</CardTitle>
                <CardDescription>JWT header information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Textarea
                    value={header}
                    readOnly
                    className="min-h-[120px] font-mono text-sm"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(header, 'Header')}
                  >
                    {copiedField === 'Header' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {payload && (
            <Card>
              <CardHeader>
                <CardTitle>Payload</CardTitle>
                <CardDescription>JWT payload data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Textarea
                    value={payload}
                    readOnly
                    className="min-h-[200px] font-mono text-sm"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(payload, 'Payload')}
                  >
                    {copiedField === 'Payload' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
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

export default JWTDecoderTool;