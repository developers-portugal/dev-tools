import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { Toaster } from '../ui/toaster';

const RegexTesterTool = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('');
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!pattern || !testString) {
      setMatches([]);
      setError('');
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);
      const foundMatches = [];
      let match;

      if (flags.includes('g')) {
        while ((match = regex.exec(testString)) !== null) {
          foundMatches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1)
          });
          // Prevent infinite loop
          if (match.index === regex.lastIndex) {
            regex.lastIndex++;
          }
        }
      } else {
        match = regex.exec(testString);
        if (match) {
          foundMatches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1)
          });
        }
      }

      setMatches(foundMatches);
      setError('');
    } catch (err) {
      setError(err.message);
      setMatches([]);
    }
  }, [pattern, flags, testString]);

  const highlightMatches = () => {
    if (!pattern || !testString || matches.length === 0) {
      return testString;
    }

    let result = '';
    let lastIndex = 0;

    matches.forEach((match) => {
      result += testString.slice(lastIndex, match.index);
      result += `<mark class="bg-yellow-200 dark:bg-yellow-600">${match.text}</mark>`;
      lastIndex = match.index + match.text.length;
    });

    result += testString.slice(lastIndex);
    return result;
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
          <h1 className="text-3xl font-bold text-foreground">Regex Tester</h1>
          <p className="mt-2 text-muted-foreground">Test regular expressions with live matching</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Regular Expression</CardTitle>
              <CardDescription>Enter your regex pattern and flags</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Pattern</label>
                  <Input
                    type="text"
                    placeholder="[A-Za-z0-9]+"
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value)}
                    className="font-mono"
                  />
                </div>
                <div className="w-32">
                  <label className="text-sm font-medium mb-2 block">Flags</label>
                  <Input
                    type="text"
                    placeholder="g, i, m"
                    value={flags}
                    onChange={(e) => setFlags(e.target.value)}
                    className="font-mono"
                  />
                </div>
              </div>
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive rounded">
                  <p className="text-sm text-destructive font-medium">Invalid regex: {error}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Test String</CardTitle>
              <CardDescription>Enter text to test against your regex</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter test string here..."
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                className="min-h-[150px] font-mono"
              />
            </CardContent>
          </Card>

          {matches.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Matches ({matches.length})</CardTitle>
                <CardDescription>Highlighted matches in your test string</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="p-4 bg-muted rounded font-mono text-sm whitespace-pre-wrap break-words"
                  dangerouslySetInnerHTML={{ __html: highlightMatches() }}
                />
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Match Details:</h4>
                  {matches.map((match, index) => (
                    <div key={index} className="p-3 bg-muted rounded text-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-semibold">Match {index + 1}:</span>
                          <code className="ml-2 px-2 py-1 bg-background rounded">{match.text}</code>
                        </div>
                        <span className="text-muted-foreground">Index: {match.index}</span>
                      </div>
                      {match.groups.length > 0 && (
                        <div className="mt-2">
                          <span className="text-muted-foreground">Groups: </span>
                          {match.groups.map((group, gIndex) => (
                            <code key={gIndex} className="ml-2 px-2 py-1 bg-background rounded">
                              {group || 'undefined'}
                            </code>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {pattern && testString && matches.length === 0 && !error && (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">No matches found</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default RegexTesterTool;