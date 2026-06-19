"use client";

import { useState } from "react";
import { Button } from "@/components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card";
import { Input } from "@/components/ui/8bit/input";
import { Label } from "@/components/ui/8bit/label";
import { Badge } from "@/components/ui/8bit/badge";
import { Progress } from "@/components/ui/8bit/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/8bit/avatar";
import { Separator } from "@/components/ui/8bit/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/8bit/dialog";

export default function DemoPage() {
  const [progress, setProgress] = useState(42);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl space-y-12 px-6 py-16">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-3">
            <Badge>v0.1</Badge>
            <Badge variant="secondary">8bit</Badge>
            <Badge variant="outline">demo</Badge>
          </div>
          <h1 className="retro text-3xl leading-snug md:text-5xl">
            Firefly · 8-bit Lab
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Press start. Drop an image. Pick a recipe. The pixels do the rest.
          </p>
        </header>

        <Separator />

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="retro text-xl">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        {/* Form */}
        <section className="space-y-6">
          <h2 className="retro text-xl">Upload</h2>
          <Card>
            <CardHeader>
              <CardTitle>New Job</CardTitle>
              <CardDescription>Send an image to the processing queue.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="job-name">Job name</Label>
                <Input id="job-name" placeholder="my-cool-render" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="recipe">Recipe</Label>
                <Input id="recipe" placeholder="bg-replace-v1.json" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prompt">Prompt</Label>
                <Input id="prompt" placeholder="neon arcade background" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between gap-3">
              <Button variant="outline">Cancel</Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Start</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm job</DialogTitle>
                    <DialogDescription>
                      Once submitted, this consumes Firefly credits. Continue?
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Confirm</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        </section>

        {/* Progress + queue */}
        <section className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Queue</CardTitle>
              <CardDescription>3 active</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "sunset.jpg", state: "Running" },
                { name: "logo.png", state: "Queued" },
                { name: "hero.webp", state: "Queued" },
              ].map((j) => (
                <div key={j.name} className="flex items-center justify-between gap-2 text-sm">
                  <span className="truncate">{j.name}</span>
                  <Badge variant={j.state === "Running" ? "default" : "secondary"}>
                    {j.state}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>sunset.jpg</CardTitle>
              <CardDescription>bg-replace-v1 · {progress}%</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={progress} />
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => setProgress((p) => Math.max(0, p - 10))}>
                  -10
                </Button>
                <Button size="sm" onClick={() => setProgress((p) => Math.min(100, p + 10))}>
                  +10
                </Button>
                <Button size="sm" variant="destructive" onClick={() => setProgress(0)}>
                  Reset
                </Button>
                <Button size="sm" variant="outline" onClick={() => setProgress(100)}>
                  Finish
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Players */}
        <section className="space-y-6">
          <h2 className="retro text-xl">Players</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "ada", credits: 1420 },
              { name: "linus", credits: 980 },
              { name: "grace", credits: 2310 },
            ].map((p) => (
              <Card key={p.name}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/9.x/pixel-art/svg?seed=${p.name}`} alt={p.name} />
                    <AvatarFallback>{p.name[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <CardTitle className="retro text-base">{p.name}</CardTitle>
                    <CardDescription>{p.credits} credits</CardDescription>
                  </div>
                </CardHeader>
                <CardFooter>
                  <Badge>online</Badge>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
