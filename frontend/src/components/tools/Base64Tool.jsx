import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Copy, Check, Upload } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const Base64Tool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [textInput, setTextInput] = useState('');
  const [textOutput, setTextOutput] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [copied, setCopied] = useState(false);

  const encodeText = () => {
    try {
      const encoded = btoa(textInput);
      setTextOutput(encoded);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to encode text',
        variant: 'destructive'
      });
    }
  };

  const decodeText = () => {
    try {
      const decoded = atob(textInput);
      setTextOutput(decoded);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Invalid Base64 string',
        variant: 'destructive'
      });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result);
      };
      reader.readAsDataURL(file);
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
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tools
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Base64 Encoder/Decoder</h1>
          <p className="mt-2 text-muted-foreground">Encode and decode text, or convert images to Base64</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="text" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text">Text Encoding</TabsTrigger>
            <TabsTrigger value="image">Image to Base64</TabsTrigger>
          </TabsList>

          <TabsContent value="text" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Input</CardTitle>
                  <CardDescription>Enter text to encode or decode</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Enter your text here..."
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    className="min-h-[150px] font-mono"
                  />
                  <div className="flex gap-3 mt-4">
                    <Button onClick={encodeText} className="flex-1">Encode to Base64</Button>
                    <Button onClick={decodeText} variant="outline" className="flex-1">Decode from Base64</Button>
                  </div>
                </CardContent>
              </Card>

              {textOutput && (
                <Card>
                  <CardHeader>
                    <CardTitle>Output</CardTitle>
                    <CardDescription>Result of encoding/decoding</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <Textarea
                        value={textOutput}
                        readOnly
                        className="min-h-[150px] font-mono"
                      />
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(textOutput)}
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="image" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Image</CardTitle>
                <CardDescription>Convert any image to Base64 string</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-sm text-muted-foreground">Click to upload an image</p>
                    </label>
                  </div>

                  {imageBase64 && (
                    <div className="space-y-4">
                      <div className="border border-border rounded-lg p-4">
                        <img src={imageBase64} alt="Preview" className="max-w-full h-auto mx-auto max-h-[300px]" />
                      </div>
                      <div className="relative">
                        <Textarea
                          value={imageBase64}
                          readOnly
                          className="min-h-[150px] font-mono text-xs"
                        />
                        <Button
                          size="icon"
                          variant="outline"
                          className="absolute top-2 right-2"
                          onClick={() => copyToClipboard(imageBase64)}
                        >
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Base64Tool;
