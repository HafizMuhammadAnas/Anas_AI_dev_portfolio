import React from 'react';
import { TypeAnimation } from 'react-type-animation';

/** Full name stays static so it never flashes partial text (e.g. "Mu"); roles animate below. */
const TypingAnimation = () => {
  return (
    <div className="space-y-2">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
        Muhammad Anas
      </h1>
      <p className="text-lg sm:text-xl font-medium text-gray-700 dark:text-gray-300 min-h-[1.75rem]">
        <TypeAnimation
          sequence={[
            'Technical Project Lead',
            2200,
            'AI/ML Engineer',
            2200,
            'Agentic AI & LLM Systems',
            2200,
            'RAG & Multi-Agent Orchestration',
            2200,
          ]}
          wrapper="span"
          cursor
          repeat={Infinity}
        />
      </p>
    </div>
  );
};

export default TypingAnimation;
