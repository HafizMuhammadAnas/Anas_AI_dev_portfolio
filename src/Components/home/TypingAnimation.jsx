import React from 'react';
import { TypeAnimation } from 'react-type-animation';

const TypingAnimation = () => {
  return (
    <TypeAnimation
      sequence={[
        'Muhammad Anas', // Types this text
        2000, // Waits 2s
        '', // Deletes everything
        1000,
        'Sr.AI Developer', // Types this text
        2000,
        'ChatBot Developer',
        2000,
        'Generative AI Engineer',
        2000,
        'AI Researcher',
        2000,
      ]}
      wrapper="h1"
      cursor={true}
      repeat={Infinity}
      style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'inherit' }}
    />
  );
};

export default TypingAnimation;
