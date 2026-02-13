import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Sparkles } from "lucide-react"

export function Hero() {
    return (
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
            <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
                <div className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span>Introducing AI Platform v1.0</span>
                </div>
                <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                    Supercharge your workflow with <br className="hidden sm:inline" />
                    <span className="text-primary">Enterprise AI Agents</span>
                </h1>
                <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
                    Build, deploy, and scale autonomous AI agents in seconds.
                    Secure, reliable, and production-ready for your business needs.
                </p>
                <div className="space-x-4">
                    <Link href="/signup">
                        <Button size="lg" className="h-11 px-8">
                            Get Started
                        </Button>
                    </Link>
                    <Link href="/login">
                        <Button size="lg" variant="outline" className="h-11 px-8">
                            View Demo
                        </Button>
                    </Link>
                </div>

                {/* Abstract dashboard preview */}
                <div className="mt-10 relative mx-auto w-full max-w-[800px] overflow-hidden rounded-lg border bg-background shadow-xl sm:mt-20">
                    <div className="flex h-10 items-center gap-2 border-b bg-muted/40 px-4">
                        <div className="h-3 w-3 rounded-full bg-red-500" />
                        <div className="h-3 w-3 rounded-full bg-yellow-500" />
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                    </div>
                    <div className="p-8 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <Bot className="h-6 w-6 text-primary" />
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 w-[200px] rounded bg-muted"></div>
                                <div className="h-3 w-[160px] rounded bg-muted"></div>
                            </div>
                        </div>
                        <div className="h-[200px] w-full rounded-md bg-muted/20 border-2 border-dashed border-muted flex items-center justify-center text-muted-foreground">
                            AI Agent Workspace Preview
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
