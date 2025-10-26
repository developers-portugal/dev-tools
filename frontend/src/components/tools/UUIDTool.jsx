import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Copy, Check, RefreshCw } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const UUIDTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [uuids, setUuids] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState('');

  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const generateUUIDs = () => {
    const count = Math.min(Math.max(1, parseInt(quantity) || 1), 100);
    const newUuids = Array.from({ length: count }, () => ({
      id: Date.now() + Math.random(),
      uuid: generateUUID()
    }));
    setUuids(newUuids);
    toast({
      title: 'Generated!',
      description: `${count} UUID${count > 1 ? 's' : ''} generated successfully`
    });
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast({
      title: 'Copied!',
      description: 'UUID copied to clipboard'
    });
    setTimeout(() => setCopied(''), 2000);
  };

  const copyAllUUIDs = () => {
    const allUuids = uuids.map(u => u.uuid).join('\n');
    navigator.clipboard.writeText(allUuids);
    toast({
      title: 'Copied!',
      description: 'All UUIDs copied to clipboard'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tools
          </Button>
          <h1 className="text-3xl font-bold text-foreground">UUID Generator</h1>
          <p className="mt-2 text-muted-foreground">Generate random UUIDs (v4) for your development needs</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Generate UUIDs</CardTitle>
            <CardDescription>Create one or multiple UUIDs at once</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Quantity (1-100)</label>
                  <Input
                    type="number"
                    min="1"
                    max="100"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Enter quantity"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={generateUUIDs} className="w-full">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Generate
                  </Button>
                </div>
              </div>

              {uuids.length > 0 && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Generated UUIDs</h3>
                    {uuids.length > 1 && (
                      <Button onClick={copyAllUUIDs} variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy All
                      </Button>
                    )}
                  </div>
                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {uuids.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                      >
                        <code className="flex-1 font-mono text-sm">{item.uuid}</code>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => copyToClipboard(item.uuid, item.id)}
                        >
                          {copied === item.id ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {uuids.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No UUIDs generated yet. Click "Generate" to create UUIDs.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>About UUID v4</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                UUID (Universally Unique Identifier) v4 is a randomly generated 128-bit identifier.
              </p>
              <p>
                The format is: <code className="bg-muted px-2 py-1 rounded">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</code>
              </p>
              <p>
                These UUIDs are ideal for database primary keys, session IDs, and any scenario requiring unique identifiers.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default UUIDTool;
