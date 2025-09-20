"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  BookmarkIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// Monaco Editor will be imported dynamically
let MonacoEditor: React.ComponentType<{
  height: string;
  language: string;
  value: string;
  onChange: (value: string | undefined) => void;
  theme: string;
  options: Record<string, unknown>;
}> | null = null;

const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "sql", label: "SQL" },
];

const templates = {
  javascript: `// JavaScript Template
function solution() {
    // Your code here
    return;
}

// Test your solution
console.log(solution());`,
  typescript: `// TypeScript Template
function solution(): any {
    // Your code here
    return;
}

// Test your solution
console.log(solution());`,
  python: `# Python Template
def solution():
    # Your code here
    pass

# Test your solution
print(solution())`,
  java: `// Java Template
public class Solution {
    public static void main(String[] args) {
        // Your code here
    }
}`,
  cpp: `// C++ Template
#include <iostream>
using namespace std;

int main() {
    // Your code here
    return 0;
}`,
  go: `// Go Template
package main

import "fmt"

func main() {
    // Your code here
}`,
  rust: `// Rust Template
fn main() {
    // Your code here
}`,
  sql: `-- SQL Template
SELECT 
    -- Your query here
FROM 
    -- table_name
WHERE 
    -- conditions;`,
};

export default function CodeEditor() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [isEditorLoaded, setIsEditorLoaded] = useState(false);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  useEffect(() => {
    // Load Monaco Editor dynamically
    const loadMonaco = async () => {
      try {
        const monaco = await import("@monaco-editor/react");
        MonacoEditor = monaco.default;
        setIsEditorLoaded(true);
      } catch (error) {
        console.error("Failed to load Monaco Editor:", error);
        toast.error("Failed to load code editor");
      }
    };
    loadMonaco();
  }, []);

  useEffect(() => {
    // Set initial template
    setCode(templates[language as keyof typeof templates] || "");
  }, [language]);

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    setCode(templates[newLanguage as keyof typeof templates] || "");
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput("Running code...");

    try {
      // Simulate code execution
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real implementation, you would send the code to a backend service
      // that can execute the code safely
      setOutput(
        "Code executed successfully!\n\nNote: This is a demo. In a real implementation, your code would be executed on a secure backend service."
      );
    } catch (error) {
      setOutput("Error executing code: " + error);
    } finally {
      setIsRunning(false);
    }
  };

  const saveCode = async () => {
    try {
      const response = await fetch("/api/code/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
        }),
      });

      if (response.ok) {
        toast.success("Code saved successfully!");
      } else {
        toast.error("Failed to save code");
      }
    } catch (error) {
      toast.error("An error occurred while saving");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={() => router.push("/dashboard")}
                className="mr-4"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
              <div className="flex items-center space-x-2">
                <CodeBracketIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  Code Editor
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
              <Button onClick={runCode} disabled={isRunning} variant="outline">
                <PlayIcon className="h-4 w-4 mr-2" />
                {isRunning ? "Running..." : "Run"}
              </Button>
              <Button onClick={saveCode}>
                <BookmarkIcon className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Editor */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
            <div className="flex items-center space-x-4">
              <DocumentTextIcon className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                main.
                {language === "javascript"
                  ? "js"
                  : language === "typescript"
                  ? "ts"
                  : language}
              </span>
            </div>
          </div>
          <div className="flex-1">
            {isEditorLoaded && MonacoEditor ? (
              <MonacoEditor
                height="100%"
                language={language}
                value={code}
                onChange={(value: string | undefined) => setCode(value || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            ) : (
              <div className="h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Loading editor...
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Output Panel */}
        <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
          <div className="bg-gray-50 dark:bg-gray-700 px-4 py-2 border-b border-gray-200 dark:border-gray-600">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Output
            </h3>
          </div>
          <div className="flex-1 p-4">
            <pre className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap font-mono">
              {output || 'No output yet. Click "Run" to execute your code.'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
