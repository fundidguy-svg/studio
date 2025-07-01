"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Moon, Sun } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

type SettingsPanelProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
  opacity: number;
  setOpacity: Dispatch<SetStateAction<number>>;
};

export function SettingsPanel({ isOpen, onOpenChange, theme, setTheme, opacity, setOpacity }: SettingsPanelProps) {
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
        </div>
      </SheetContent>
    </Sheet>
  )
}
