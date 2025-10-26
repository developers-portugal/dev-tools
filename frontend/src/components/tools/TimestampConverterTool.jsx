import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const TimestampConverterTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Initialize with current timestamp and date
  const now = Date.now();
  const currentDate = new Date(now);
  const formattedDate = currentDate.toISOString().slice(0, 16); // Format for datetime-local input
  
  const [timestamp, setTimestamp] = useState(Math.floor(now / 1000).toString());
  const [humanDate, setHumanDate] = useState(formattedDate);
  const [results, setResults] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  // Auto-convert on initial load
  useEffect(() => {
    // Convert initial timestamp
    const ts = parseInt(timestamp);
    const date = new Date(ts * 1000);
    
    setResults({
      fullDate: date.toString(),
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString()
    });
  }, []);

  const convertFromTimestamp = () => {
    try {
      const ts = parseInt(timestamp);
      if (isNaN(ts)) {
        throw new Error('Invalid timestamp');
      }
      
      // Handle both seconds and milliseconds
      const date = ts > 10000000000 ? new Date(ts) : new Date(ts * 1000);
      
      setResults({
        fullDate: date.toString(),
        iso: date.toISOString(),
        utc: date.toUTCString(),
        local: date.toLocaleString(),
        date: date.toLocaleDateString(),
        time: date.toLocaleTimeString()
      });

      toast({
        title: 'Converted',
        description: 'Timestamp converted successfully'
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Invalid timestamp',
        variant: 'destructive'
      });
    }
  };

  const convertToTimestamp = () => {
    try {
      const date = new Date(humanDate);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date');
      }

      const unixSeconds = Math.floor(date.getTime() / 1000);
      const unixMillis = date.getTime();

      setResults({
        unixSeconds: unixSeconds.toString(),
        unixMilliseconds: unixMillis.toString(),
        iso: date.toISOString()
      });

      toast({
        title: 'Converted',
        description: 'Date converted to timestamp'
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Invalid date format',
        variant: 'destructive'
      });
    }
  };

  const getCurrentTimestamp = () => {
    const now = Date.now();
    const date = new Date(now);
    
    setResults({
      unixSeconds: Math.floor(now / 1000).toString(),
      unixMilliseconds: now.toString(),
      iso: date.toISOString(),
      fullDate: date.toString()
    });

    toast({
      title: 'Current Timestamp',
      description: 'Current timestamp generated'
    });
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
          <h1 className="text-3xl font-bold text-foreground">Timestamp Converter</h1>
          <p className="mt-2 text-muted-foreground">Convert between Unix timestamps and human-readable dates</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Timestamp</CardTitle>
              <CardDescription>Get the current Unix timestamp</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={getCurrentTimestamp} className="w-full">Get Current Timestamp</Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Timestamp to Date</CardTitle>
                <CardDescription>Convert Unix timestamp to date</CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="text"
                  placeholder="1234567890"
                  value={timestamp}
                  onChange={(e) => setTimestamp(e.target.value)}
                  className="font-mono"
                />
                <Button onClick={convertFromTimestamp} className="w-full mt-4">Convert</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Date to Timestamp</CardTitle>
                <CardDescription>Convert date to Unix timestamp</CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  type="datetime-local"
                  value={humanDate}
                  onChange={(e) => setHumanDate(e.target.value)}
                />
                <Button onClick={convertToTimestamp} className="w-full mt-4">Convert</Button>
              </CardContent>
            </Card>
          </div>

          {results && (
            <Card>
              <CardHeader>
                <CardTitle>Results</CardTitle>
                <CardDescription>Conversion results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(results).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2 p-3 bg-muted rounded">
                      <div className="flex-1">
                        <p className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                        <p className="font-mono text-sm mt-1">{value}</p>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(value, key)}
                      >
                        {copiedField === key ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default TimestampConverterTool;