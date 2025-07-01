"use client";

import { useState, type Dispatch, type SetStateAction, useId, useEffect } from "react";
import { Plus, X, Settings, Search, ChevronLeft, ChevronRight, RotateCcw, Download, Github, Twitter, MessageSquare, Shield, LifeBuoy, Bird, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsPanel } from "@/components/settings-panel";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { summarizeUrl } from "@/ai/flows/summarize-url-flow";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { Skeleton } from "./ui/skeleton";

const NewTabPage = ({ onNavigate }: { onNavigate: (query: string) => void }) => {
  const [term, setTerm] = useState("");
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) onNavigate(term);
  };
  
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-background/50">
      <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-4">Aura</h1>
      <form onSubmit={handleSearch} className="w-full max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search the web or type a URL" 
            className="pl-10 h-12 text-lg rounded-full shadow-lg"
          />
        </div>
      </form>
      <div className="mt-8 grid grid-cols-3 gap-4">
        {[
          { name: "GitHub", query: "https://github.com", icon: <Github className="w-6 h-6" /> },
          { name: "X", query: "https://x.com", icon: <Twitter className="w-6 h-6" /> },
          { name: "Reddit", query: "https://reddit.com", icon: <MessageSquare className="w-6 h-6" />},
        ].map(item => (
          <a key={item.name} href={item.query} onClick={(e) => {e.preventDefault(); onNavigate(item.query)}} className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-primary/10 transition-colors group">
            <div className="h-12 w-12 flex items-center justify-center bg-muted rounded-full group-hover:bg-primary/20 text-foreground">{item.icon}</div>
            <span className="text-sm font-medium">{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

type Tab = {
  id: string;
  title: string;
  url: string;
  key: number;
  history: string[];
  historyIndex: number;
};

export type SearchEngine = {
  name: string;
  icon: React.ReactNode;
  url: string;
};

const searchEngines: SearchEngine[] = [
    { name: 'Bing', icon: <Search className="h-4 w-4" />, url: "https://www.bing.com/search?q=" },
    { name: 'DuckDuckGo', icon: <Bird className="h-4 w-4" />, url: "https://duckduckgo.com/?q=" },
    { name: 'Startpage', icon: <LifeBuoy className="h-4 w-4" />, url: "https://www.startpage.com/do/dsearch?query=" },
    { name: 'Brave', icon: <Shield className="h-4 w-4" />, url: "https://search.brave.com/search?q=" },
];

type BrowserUIProps = {
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
  opacity: number;
  setOpacity: Dispatch<SetStateAction<number>>;
};

export default function BrowserUI({ theme, setTheme, opacity, setOpacity }: BrowserUIProps) {
  const uniqueId = useId();
  const initialTabId = `${uniqueId}-tab-1`;
  
  const [tabs, setTabs] = useState<Tab[]>([
    { id: initialTabId, title: "New Tab", url: "about:newtab", key: Date.now(), history: ["about:newtab"], historyIndex: 0 },
  ]);
  const [activeTab, setActiveTab] = useState<string>(initialTabId);
  const [addressBarValue, setAddressBarValue] = useState("");
  const [searchEngine, setSearchEngine] = useState<SearchEngine>(searchEngines[0]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryUrl, setSummaryUrl] = useState("");

  const currentTab = tabs.find(t => t.id === activeTab);

  useEffect(() => {
    if (currentTab) {
      const currentUrl = currentTab.history[currentTab.historyIndex];
      setAddressBarValue(currentUrl === 'about:newtab' ? '' : currentUrl);
    }
  }, [currentTab]);
  
  const isURL = (str: string) => {
    try {
      new URL(str);
      return true;
    } catch (_) {
      return str.includes('.') && !str.includes(' ');
    }
  };

  const navigateTo = (tabId: string, query: string) => {
    let newUrl = "";
    let newTitle = query;

    if (isURL(query)) {
      newUrl = query.startsWith('http') ? query : `https://${query}`;
    } else {
      newUrl = `${searchEngine.url}${encodeURIComponent(query)}`;
    }
    
    try {
        const urlObject = new URL(newUrl);
        newTitle = urlObject.hostname;
    } catch (_) {
        // keep query as title for search terms
    }

    setTabs(prevTabs => prevTabs.map(tab => {
        if (tab.id === tabId) {
            const newHistory = tab.history.slice(0, tab.historyIndex + 1);
            newHistory.push(newUrl);
            return {
                ...tab,
                url: newUrl,
                title: newTitle.length > 20 ? `${newTitle.substring(0, 17)}...` : newTitle,
                key: Date.now(),
                history: newHistory,
                historyIndex: newHistory.length - 1,
            };
        }
        return tab;
    }));
    setActiveTab(tabId);
  };
  
  const addTab = () => {
    const newTabId = `${uniqueId}-tab-${tabs.length + Date.now()}`;
    const newTab: Tab = {
      id: newTabId,
      title: "New Tab",
      url: "about:newtab",
      key: Date.now(),
      history: ["about:newtab"],
      historyIndex: 0,
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTab(newTabId);
  };
  
  const closeTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    const tabIndex = tabs.findIndex(t => t.id === tabId);
    
    if (tabs.length === 1) {
        const newTabId = `${uniqueId}-tab-${Date.now()}`;
        setTabs([{ id: newTabId, title: "New Tab", url: "about:newtab", key: Date.now(), history: ["about:newtab"], historyIndex: 0 }]);
        setActiveTab(newTabId);
        return;
    }
    
    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);
    
    if (activeTab === tabId) {
      const newActiveIndex = Math.max(0, tabIndex - 1);
      setActiveTab(newTabs[newActiveIndex].id);
    }
  };

  const reloadTab = (tabId: string) => {
    const currentTab = tabs.find(t => t.id === tabId);
    if (!currentTab || currentTab.url === 'about:newtab') return;
    setTabs(prevTabs => prevTabs.map(tab => 
        tab.id === tabId ? { ...tab, key: Date.now() } : tab
      ));
  }

  const goBack = (tabId: string) => {
    setTabs(prevTabs => prevTabs.map(tab => {
        if (tab.id === tabId && tab.historyIndex > 0) {
            const newIndex = tab.historyIndex - 1;
            return { ...tab, url: tab.history[newIndex], key: Date.now(), historyIndex: newIndex };
        }
        return tab;
    }));
  };

  const goForward = (tabId: string) => {
    setTabs(prevTabs => prevTabs.map(tab => {
        if (tab.id === tabId && tab.historyIndex < tab.history.length - 1) {
            const newIndex = tab.historyIndex + 1;
            return { ...tab, url: tab.history[newIndex], key: Date.now(), historyIndex: newIndex };
        }
        return tab;
    }));
  };

  const handleSummarize = async () => {
    if (!currentTab || currentTab.history[currentTab.historyIndex] === 'about:newtab') return;

    const url = currentTab.history[currentTab.historyIndex];
    setSummaryUrl(url);
    setIsSummaryOpen(true);
    setIsSummarizing(true);
    setSummary("");

    try {
        const result = await summarizeUrl({ url });
        setSummary(result.summary);
    } catch (error) {
        console.error(error);
        setSummary("Sorry, an error occurred while generating the summary.");
    } finally {
        setIsSummarizing(false);
    }
  };

  const canGoBack = currentTab ? currentTab.historyIndex > 0 : false;
  const canGoForward = currentTab ? currentTab.historyIndex < currentTab.history.length - 1 : false;
  const canReload = currentTab ? currentTab.history[currentTab.historyIndex] !== 'about:newtab' : false;
  
  const cardColor = theme === 'dark' ? '220 26% 16%' : '0 0% 100%';
  const bgStyle = { backgroundColor: `hsl(${cardColor} / ${opacity / 100})` };
  
  const maxTabWidth = 220;
  const minTabWidth = 80;
  const tabContainerWidth = 1000;
  const tabWidth = Math.max(minTabWidth, Math.min(maxTabWidth, (tabContainerWidth - 80) / tabs.length));

  return (
    <TooltipProvider>
      <div className="w-full h-full flex flex-col transition-all duration-300 ease-in-out">
        <div 
            className="flex-grow flex flex-col overflow-hidden backdrop-blur-md rounded-lg border"
            style={bgStyle}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-grow">
            <div className="flex items-center border-b pl-2 pt-1">
              <TabsList className="bg-transparent p-0 min-w-0 justify-start">
                <div className="flex overflow-x-auto no-scrollbar">
                    {tabs.map(tab => (
                      <TabsTrigger 
                        key={tab.id} 
                        value={tab.id}
                        className={cn(
                          "relative px-3 py-2 text-sm data-[state=active]:shadow-none data-[state=active]:bg-background/50 data-[state=active]:text-foreground rounded-t-md rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary flex items-center gap-2 transition-all duration-200",
                          "flex-shrink-0"
                        )}
                        style={{ maxWidth: `${maxTabWidth}px`, flexBasis: `${tabWidth}px` }}
                      >
                        <span className="truncate">{tabs.find(t => t.id === tab.id)?.history[tabs.find(t => t.id === tab.id)?.historyIndex ?? 0] === 'about:newtab' ? 'New Tab' : new URL(tabs.find(t => t.id === tab.id)?.history[tabs.find(t => t.id === tab.id)?.historyIndex ?? 0] ?? 'https://a').hostname}</span>
                        <Button variant="ghost" size="icon" className="h-5 w-5 ml-auto flex-shrink-0" onClick={(e) => closeTab(e, tab.id)}>
                            <X className="h-3 w-3" />
                        </Button>
                      </TabsTrigger>
                    ))}
                </div>
              </TabsList>
              <Button variant="ghost" size="icon" className="h-7 w-7 ml-1 flex-shrink-0" onClick={addTab}>
                <Plus className="h-4 w-4" />
              </Button>
              <div className="flex-grow" />
              <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" disabled>
                        <Download className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Downloads (not available)</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => setIsSettingsOpen(true)}>
                        <Settings className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Settings</p>
                </TooltipContent>
              </Tooltip>
            </div>
            
            <div className="flex items-center gap-2 p-2 border-b bg-background/20">
              <Button variant="ghost" size="icon" onClick={() => activeTab && goBack(activeTab)} disabled={!canGoBack}><ChevronLeft className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" onClick={() => activeTab && goForward(activeTab)} disabled={!canGoForward}><ChevronRight className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" onClick={() => activeTab && reloadTab(activeTab)} disabled={!canReload}><RotateCcw className="h-4 w-4"/></Button>
              <div className="relative flex-grow">
                 <div className="absolute left-1 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center">
                    {searchEngine.icon}
                </div>
                <Input 
                    placeholder={`Search with ${searchEngine.name} or type a URL`}
                    className="h-10 pl-11 pr-4"
                    value={addressBarValue}
                    onChange={(e) => setAddressBarValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim() && activeTab) {
                            navigateTo(activeTab, e.currentTarget.value)
                        }
                    }}
                    onFocus={(e) => e.target.select()}
                />
              </div>
               <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={handleSummarize} disabled={!currentTab || currentTab.history[currentTab.historyIndex] === 'about:newtab'}>
                        <Sparkles className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Summarize with AI</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <main className="flex-grow bg-background overflow-y-auto">
                {tabs.map(tab => (
                  <TabsContent key={tab.id} value={tab.id} className="w-full h-full m-0">
                    {tab.history[tab.historyIndex] === 'about:newtab' ? (
                       <NewTabPage onNavigate={(query) => navigateTo(tab.id, query)} />
                    ) : (
                       <iframe 
                        key={tab.key} 
                        src={tab.history[tab.historyIndex]}
                        className="w-full h-full border-0"
                        title={tab.title}
                        referrerPolicy="no-referrer"
                        allow="fullscreen; payment; geolocation; microphone; camera"
                       />
                    )}
                  </TabsContent>
                ))}
            </main>
          </Tabs>
        </div>
      </div>
      <SettingsPanel
        isOpen={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        theme={theme}
        setTheme={setTheme}
        opacity={opacity}
        setOpacity={setOpacity}
        searchEngines={searchEngines}
        searchEngine={searchEngine}
        setSearchEngine={setSearchEngine}
      />
      <Sheet open={isSummaryOpen} onOpenChange={setIsSummaryOpen}>
        <SheetContent>
            <SheetHeader>
            <SheetTitle>AI Summary</SheetTitle>
            <SheetDescription className="truncate">
                Summary of: {summaryUrl}
            </SheetDescription>
            </SheetHeader>
            <div className="py-4 space-y-4">
            {isSummarizing ? (
                <div className="space-y-2 pt-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-4 w-full pt-4" />
                    <Skeleton className="h-4 w-[220px]" />
                </div>
            ) : (
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{summary}</p>
            )}
            </div>
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  );
}
