import React, { useEffect } from "react";
import { codeSnippets } from "@/data/codeSnippets";
import CodeCard from "@/components/CodeCard";

const Index = () => {
  // Set dark mode on page load
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background dark:bg-slate-900">
      <div className="container mx-auto py-4 px-2 md:py-6 md:px-4 lg:py-8">
        <header className="mb-4 md:mb-6 lg:mb-8 text-center">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary dark:text-white mb-2">Code Cheat Sheet</h1>
          <p className="text-xs md:text-sm lg:text-base text-muted-foreground dark:text-slate-400 max-w-xl mx-auto">
            Codes in this file arent tested and cant guarantee executions
          </p>
        </header>

        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3 lg:gap-4">
          {codeSnippets.map((snippet) => (
            <div key={snippet.id} className="h-full">
              <CodeCard snippet={snippet} />
            </div>
          ))}
        </div>

        <footer className="mt-6 md:mt-8 lg:mt-12 text-center text-xs md:text-sm text-muted-foreground dark:text-slate-500">
          <p>© 2025 Code Cheat Sheet | Click any snippet to copy</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
