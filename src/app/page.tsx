"use client";

import {
  AnimatedButton,
  AnimatedText,
  FloatingCard,
  ParticleBackground,
  StaggeredContainer,
} from "@/components/animations";
import {
  ArrowRightIcon,
  ChartBarIcon,
  CodeBracketIcon,
  CpuChipIcon,
  RocketLaunchIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground
        className="opacity-30"
        particleColor="#3b82f6"
        density={60}
      />

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <AnimatedText delay={0.3} className="mb-6">
            <div className="flex items-center justify-center mb-4">
              <SparklesIcon className="h-8 w-8 text-yellow-500 mr-3 animate-pulse" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
                Next-Level AI Learning Platform
              </span>
            </div>
          </AnimatedText>

          <AnimatedText delay={0.5} className="mb-6">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              <span className="text-gray-900 dark:text-white block mb-2">
                Master Programming
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-teal-500 animate-pulse">
                with AI-Powered Learning
              </span>
            </h1>
          </AnimatedText>

          <AnimatedText delay={0.7} className="mb-12">
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Unlock your coding potential with personalized AI-generated
              challenges, real-time feedback, and immersive learning experiences
              designed to accelerate your growth.
            </p>
          </AnimatedText>

          <AnimatedText delay={0.9} className="mb-16">
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              {session ? (
                <>
                  <Link href="/dashboard">
                    <AnimatedButton
                      size="lg"
                      className="text-lg px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      glowColor="rgba(147, 51, 234, 0.6)"
                    >
                      <RocketLaunchIcon className="mr-3 h-6 w-6" />
                      Go to Dashboard
                      <ArrowRightIcon className="ml-3 h-6 w-6" />
                    </AnimatedButton>
                  </Link>
                  <Link href="/questions">
                    <AnimatedButton
                      variant="outline"
                      size="lg"
                      className="text-lg px-10 py-5 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400"
                      glowColor="rgba(59, 130, 246, 0.3)"
                    >
                      Practice Questions
                    </AnimatedButton>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/signup">
                    <AnimatedButton
                      size="lg"
                      className="text-lg px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      glowColor="rgba(147, 51, 234, 0.6)"
                    >
                      <RocketLaunchIcon className="mr-3 h-6 w-6" />
                      Start Learning Now
                      <ArrowRightIcon className="ml-3 h-6 w-6" />
                    </AnimatedButton>
                  </Link>
                  <Link href="/questions">
                    <AnimatedButton
                      variant="outline"
                      size="lg"
                      className="text-lg px-10 py-5 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400"
                      glowColor="rgba(59, 130, 246, 0.3)"
                    >
                      Try Demo Questions
                    </AnimatedButton>
                  </Link>
                </>
              )}
            </div>
          </AnimatedText>
        </div>

        {/* Features Grid */}
        <StaggeredContainer
          className="grid md:grid-cols-3 gap-8 mt-20"
          staggerDelay={0.2}
        >
          <FloatingCard className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <CpuChipIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              AI-Generated Questions
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Get unlimited practice with AI-generated questions tailored to
              your skill level and learning goals. Each question is unique and
              challenging.
            </p>
          </FloatingCard>

          <FloatingCard className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <CodeBracketIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Advanced Code Editor
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Practice coding with our professional editor supporting multiple
              languages with intelligent syntax highlighting and
              auto-completion.
            </p>
          </FloatingCard>

          <FloatingCard className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <ChartBarIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Smart Progress Tracking
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
              Monitor your learning journey with detailed analytics, streaks,
              and personalized recommendations powered by AI insights.
            </p>
          </FloatingCard>
        </StaggeredContainer>

        {/* CTA Section */}
        <AnimatedText delay={1.5} className="mt-24">
          <FloatingCard className="text-center bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-teal-500/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20 dark:border-gray-700/20">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Level Up Your Skills?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
              Join thousands of developers who are already transforming their
              programming skills with our cutting-edge AI learning platform.
            </p>
            <Link href="/auth/signup">
              <AnimatedButton
                size="lg"
                className="text-xl px-12 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                glowColor="rgba(147, 51, 234, 0.8)"
              >
                Get Started Free
                <ArrowRightIcon className="ml-3 h-6 w-6" />
              </AnimatedButton>
            </Link>
          </FloatingCard>
        </AnimatedText>
      </main>
    </div>
  );
}
