"use client";

import { useState, type Dispatch, type SetStateAction, useId, useEffect } from "react";
import { Plus, X, Settings, Search, ChevronLeft, ChevronRight, RotateCcw, Star, ShieldCheck, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SettingsPanel } from "@/components/settings-panel";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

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
          { name: "Brave", query: "https://search.brave.com", icon: <ShieldCheck className="w-6 h-6" /> },
          { name: "Startpage", query: "https://startpage.com", icon: <Star className="w-6 h-6" /> },
          { name: "Google", query: "https://google.com", icon: <Search className="w-6 h-6" />},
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
    { id: initialTabId, title: "New Tab", url: "about:newtab", key: Date.now(), history: [], historyIndex: -1 },
  ]);
  const [activeTab, setActiveTab] = useState<string>(initialTabId);
  const [addressBarValue, setAddressBarValue] = useState("");
  const [searchEngine, setSearchEngine] = useState<{name: string, icon: React.ReactNode, url: string}>({name: 'Brave', icon: <ShieldCheck className="h-4 w-4 text-orange-500" />, url: "https://search.brave.com/search?q="});
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const currentTab = tabs.find(t => t.id === activeTab);

  useEffect(() => {
    if (currentTab && currentTab.url !== 'about:newtab') {
      setAddressBarValue(currentTab.url);
    } else {
      setAddressBarValue("");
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
      history: [],
      historyIndex: -1,
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTab(newTabId);
  };
  
  const closeTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    const tabIndex = tabs.findIndex(t => t.id === tabId);
    
    if (tabs.length === 1) {
        const newTabId = `${uniqueId}-tab-${Date.now()}`;
        setTabs([{ id: newTabId, title: "New Tab", url: "about:newtab", key: Date.now(), history: [], historyIndex: -1 }]);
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
            const newUrl = tab.history[newIndex];
            let newTitle = newUrl;
            try {
                const urlObject = new URL(newUrl);
                newTitle = urlObject.hostname;
            } catch (_) {}
            
            return { ...tab, url: newUrl, title: newTitle.length > 20 ? `${newTitle.substring(0, 17)}...` : newTitle, historyIndex: newIndex, key: Date.now() };
        }
        return tab;
    }));
  };

  const goForward = (tabId: string) => {
    setTabs(prevTabs => prevTabs.map(tab => {
        if (tab.id === tabId && tab.historyIndex < tab.history.length - 1) {
            const newIndex = tab.historyIndex + 1;
            const newUrl = tab.history[newIndex];
            let newTitle = newUrl;
            try {
                const urlObject = new URL(newUrl);
                newTitle = urlObject.hostname;
            } catch (_) {}

            return { ...tab, url: newUrl, title: newTitle.length > 20 ? `${newTitle.substring(0, 17)}...` : newTitle, historyIndex: newIndex, key: Date.now() };
        }
        return tab;
    }));
  };

  const canGoBack = currentTab ? currentTab.historyIndex > 0 : false;
  const canGoForward = currentTab ? currentTab.historyIndex < currentTab.history.length - 1 : false;
  const canReload = currentTab ? currentTab.url !== 'about:newtab' : false;
  
  const cardColor = theme === 'dark' ? '220 26% 16%' : '0 0% 100%';
  const bgStyle = { backgroundColor: `hsl(${cardColor} / ${opacity / 100})` };

  return (
    <TooltipProvider>
      <div className="w-full h-full flex flex-col transition-all duration-300 ease-in-out">
        <div 
            className="flex-grow flex flex-col overflow-hidden backdrop-blur-md rounded-lg border"
            style={bgStyle}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-grow">
            <div className="flex items-center border-b px-2 pt-1">
              <TabsList className="bg-transparent p-0 min-w-0">
                <div className="flex-1 flex overflow-x-auto no-scrollbar">
                    {tabs.map(tab => (
                      <TabsTrigger 
                        key={tab.id} 
                        value={tab.id}
                        className={cn(
                          "relative px-3 py-2 text-sm data-[state=active]:shadow-none data-[state=active]:bg-background/50 data-[state=active]:text-foreground rounded-t-md rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary flex items-center gap-2 transition-all duration-200",
                          "max-w-[220px] flex-shrink"
                        )}
                      >
                        <span className="truncate">{tab.title}</span>
                        <Button variant="ghost" size="icon" className="h-5 w-5 ml-1 flex-shrink-0" onClick={(e) => closeTab(e, tab.id)}>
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
              <Button variant="ghost" size="icon" onClick={() => goBack(activeTab)} disabled={!canGoBack}><ChevronLeft className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" onClick={() => goForward(activeTab)} disabled={!canGoForward}><ChevronRight className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" onClick={() => reloadTab(activeTab)} disabled={!canReload}><RotateCcw className="h-4 w-4"/></Button>
              <div className="relative flex-grow">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="absolute left-1 top-1/2 -translate-y-1/2 h-8 w-8">
                            {searchEngine.icon}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setSearchEngine({name: 'Brave', icon: <ShieldCheck className="h-4 w-4 text-orange-500" />, url: "https://search.brave.com/search?q="})}>
                            <ShieldCheck className="h-4 w-4 mr-2 text-orange-500" /> Brave
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSearchEngine({name: 'Startpage', icon: <Star className="h-4 w-4 text-blue-500" />, url: "https://www.startpage.com/search?q="})}>
                            <Star className="h-4 w-4 mr-2 text-blue-500" /> Startpage
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Input 
                    placeholder="Search or type a URL"
                    className="h-10 pl-11 pr-4"
                    value={addressBarValue}
                    onChange={(e) => setAddressBarValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim() && activeTab) {
                            navigateTo(activeTab, e.currentTarget.value)
                        }
                    }} 
                />
              </div>
            </div>

            <main className="flex-grow bg-background overflow-y-auto">
                {tabs.map(tab => (
                  <TabsContent key={tab.id} value={tab.id} className="w-full h-full m-0">
                    {tab.url === 'about:newtab' ? (
                       <NewTabPage onNavigate={(query) => navigateTo(tab.id, query)} />
                    ) : (
                       <iframe 
                        key={tab.key} 
                        src={tab.url}
                        className="w-full h-full border-0"
                        title={tab.title}
                        // sandbox="allow-scripts allow-same-origin allow-forms allow-popups" // sandbox removed to improve compatibility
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
      />
    </TooltipProvider>
  );
}
