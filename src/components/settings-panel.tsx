"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Moon, Sun } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SearchEngine } from "./browser-ui";

type SettingsPanelProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
  opacity: number;
  setOpacity: Dispatch<SetStateAction<number>>;
  searchEngines: SearchEngine[];
  searchEngine: SearchEngine;
  setSearchEngine: Dispatch<SetStateAction<SearchEngine>>;
};

export function SettingsPanel({ 
  isOpen, 
  onOpenChange, 
  theme, 
  setTheme, 
  opacity, 
  setOpacity,
  searchEngines,
  searchEngine,
  setSearchEngine,
}: SettingsPanelProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Customize your Aura Browser experience.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-8 py-8">
          <div className="flex items-center justify-between space-x-2 p-2 rounded-lg hover:bg-muted">
            <Label htmlFor="theme-mode" className="flex flex-col space-y-1 cursor-pointer">
              <span>Theme</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Toggle between light and dark modes.
              </span>
            </Label>
            <div className="flex items-center gap-2">
                <Sun className="h-5 w-5 transition-colors" />
                <Switch
                    id="theme-mode"
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    aria-label="Toggle theme"
                />
                <Moon className="h-5 w-5 transition-colors" />
            </div>
          </div>
          <div className="space-y-4 p-2 rounded-lg hover:bg-muted">
             <Label htmlFor="opacity-slider" className="flex flex-col space-y-1">
              <span>Window Transparency</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Adjust background opacity for a glass effect.
              </span>
            </Label>
            <div className="flex items-center gap-4">
                <Slider
                    id="opacity-slider"
                    min={10}
                    max={100}
                    step={5}
                    value={[opacity]}
                    onValueChange={(value) => setOpacity(value[0])}
                    className="flex-grow"
                />
                <span className="text-sm font-mono text-muted-foreground w-10 text-center">{opacity}%</span>
            </div>
          </div>
          <div className="space-y-4 p-2 rounded-lg hover:bg-muted">
            <Label htmlFor="search-engine-select" className="flex flex-col space-y-1">
              <span>Search Engine</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Choose your default search engine.
              </span>
            </Label>
            <Select
              value={searchEngine.name}
              onValueChange={(value) => {
                const selected = searchEngines.find(engine => engine.name === value);
                if (selected) {
                  setSearchEngine(selected);
                }
              }}
            >
              <SelectTrigger id="search-engine-select">
                <SelectValue placeholder="Select a search engine" />
              </SelectTrigger>
              <SelectContent>
                {searchEngines.map(engine => (
                  <SelectItem key={engine.name} value={engine.name}>
                    <div className="flex items-center gap-2">
                      {engine.icon}
                      <span>{engine.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
