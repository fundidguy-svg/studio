"use client";

import { useState, type Dispatch, type SetStateAction, useId, useEffect } from "react";
import { Plus, X, Settings, Search, ChevronLeft, ChevronRight, RotateCcw, Home, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SettingsPanel } from "@/components/settings-panel";
import { cn } from "@/lib/utils";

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
          { name: "GitHub", query: "https://github.com", icon: <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> },
          { name: "X", query: "https://x.com", icon: <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg> },
          { name: "Reddit", query: "https://reddit.com", icon: <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>Reddit</title><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.34.34 0 0 1 .238-.042l2.906.617a1.25 1.25 0 0 1 1.153-.536zM8.719 16.03c-.625 0-1.133.508-1.133 1.133s.508 1.133 1.133 1.133c.625 0 1.133-.508 1.133-1.133s-.508-1.133-1.133-1.133zm6.576 0c-.625 0-1.133.508-1.133 1.133s.508 1.133 1.133 1.133c.625 0 1.133-.508 1.133-1.133s-.508-1.133-1.133-1.133zM12 6.556c.625 0 1.133.508 1.133 1.133s-.508 1.133-1.133-1.133-1.133-.508-1.133-1.133.508-1.133 1.133-1.133z"/></svg>},
        ].map(item => (
          <a key={item.name} href="#" onClick={(e) => {e.preventDefault(); onNavigate(item.query)}} className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-primary/10 transition-colors group">
            <div className="h-12 w-12 flex items-center justify-center bg-muted rounded-full group-hover:bg-primary/20">{item.icon}</div>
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
  key: number; // for iframe reloads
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
    { id: initialTabId, title: "New Tab", url: "about:newtab", key: Date.now() },
  ]);
  const [activeTab, setActiveTab] = useState<string>(initialTabId);
  const [addressBarValue, setAddressBarValue] = useState("");
  const [searchEngine, setSearchEngine] = useState<{name: string, icon: React.ReactNode, url: string}>({name: 'Brave', icon: <ShieldCheck className="h-4 w-4 text-orange-500" />, url: "https://search.brave.com/search?q="});
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const currentTab = tabs.find(t => t.id === activeTab);
    if (currentTab && currentTab.url !== 'about:newtab') {
      setAddressBarValue(currentTab.url);
    } else {
      setAddressBarValue("");
    }
  }, [activeTab, tabs]);
  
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

    setTabs(prevTabs => prevTabs.map(tab => 
      tab.id === tabId ? { ...tab, url: newUrl, title: newTitle.length > 20 ? `${newTitle.substring(0, 17)}...` : newTitle, key: Date.now() } : tab
    ));
    setActiveTab(tabId);
  };
  
  const addTab = () => {
    const newTabId = `${uniqueId}-tab-${tabs.length + Date.now()}`;
    const newTab: Tab = {
      id: newTabId,
      title: "New Tab",
      url: "about:newtab",
      key: Date.now()
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTab(newTabId);
  };
  
  const closeTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    const tabIndex = tabs.findIndex(t => t.id === tabId);
    
    if (tabs.length === 1) {
        addTab();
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
  
  const cardColor = theme === 'dark' ? '220 26% 16%' : '0 0% 100%';
  const bgStyle = { backgroundColor: `hsl(${cardColor} / ${opacity / 100})` };

  return (
    <>
      <div className="w-full h-full flex flex-col transition-all duration-300 ease-in-out">
        <div 
            className="flex-grow flex flex-col overflow-hidden backdrop-blur-md"
            style={bgStyle}
        >
          {/* Title Bar */}
          <header className="flex items-center h-10 px-4 flex-shrink-0 border-b">
            <div className="flex-1 text-center text-sm font-medium truncate px-4">
              {tabs.find(t => t.id === activeTab)?.title || 'Aura Browser'}
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsSettingsOpen(true)}>
                    <Settings className="h-4 w-4" />
                </Button>
            </div>
          </header>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-grow">
            {/* Tabs List */}
            <div className="flex items-center border-b px-2 pt-1">
              <TabsList className="bg-transparent p-0 flex-1 flex min-w-0">
                {tabs.map(tab => (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id}
                    className="relative px-3 py-2 text-sm data-[state=active]:shadow-none data-[state=active]:bg-background/50 data-[state=active]:text-foreground rounded-t-md rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary flex-1 min-w-[100px] max-w-[220px] transition-all duration-200"
                  >
                    <span className="truncate">{tab.title}</span>
                    <Button variant="ghost" size="icon" className="h-5 w-5 ml-2 flex-shrink-0" onClick={(e) => closeTab(e, tab.id)}>
                        <X className="h-3 w-3" />
                    </Button>
                  </TabsTrigger>
                ))}
              </TabsList>
              <Button variant="ghost" size="icon" className="h-7 w-7 ml-1" onClick={addTab}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Address bar */}
            <div className="flex items-center gap-2 p-2 border-b bg-background/20">
              <Button variant="ghost" size="icon" disabled><ChevronLeft className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" disabled><ChevronRight className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" onClick={() => reloadTab(activeTab)}><RotateCcw className="h-4 w-4"/></Button>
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
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            navigateTo(activeTab, e.currentTarget.value)
                        }
                    }} 
                />
              </div>
            </div>

            {/* Content */}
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
                        sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                        title={tab.title}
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
    </>
  );
}
