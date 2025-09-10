// components/home/CodeShowcase.jsx

import React, { useState } from 'react';
import { FaTerminal } from 'react-icons/fa';
import { motion } from 'framer-motion';

const codeSnippets = {
  'Advanced RAG Pipelines': `import express from 'express';
import { VectorStoreIndex } from 'llama-index';
import OpenAI from 'openai';

const app = express();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const index = await VectorStoreIndex.load('./vector-db');

app.post('/ask', async (req, res) => {
  const { query } = req.body;
  const response = await index.query(query, {
    llm: openai.chat.completions,
  });
  res.json({ result: response });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});`,

  'AI-Driven Educational Assistant': `from transformers import Trainer, TrainingArguments
from model import MyModel
from dataset import load_dataset

model = MyModel()
dataset = load_dataset('my_dataset')

args = TrainingArguments(
    output_dir='./results',
    per_device_train_batch_size=16,
    num_train_epochs=5,
    logging_dir='./logs',
    fp16=True,
)

trainer = Trainer(
    model=model,
    args=args,
    train_dataset=dataset['train'],
    eval_dataset=dataset['validation'],
)

trainer.train()`,

  'Crop Classification using Satellite Data': `import { Kafka } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'microservice-app',
  brokers: ['kafka:9092']
});

const producer = kafka.producer();

await producer.connect();
await producer.send({
  topic: 'user-events',
  messages: [
    { value: JSON.stringify({ userId: '123', event: 'created' }) },
  ],
});`,

  'Sugarcane Variety Detection': `import torch
import torch.nn as nn

class SimpleModel(nn.Module):
    def __init__(self):
        super(SimpleModel, self).__init__()
        self.layer = nn.Linear(128, 64)

    def forward(self, x):
        return self.layer(x)

model = SimpleModel().cuda()
data = torch.randn(32, 128).cuda()
output = model(data)`
};

const features = [
  {
    title: 'Advanced RAG Pipelines',
    description: 'LLM-based pipelines with semantic chunking, hybrid search, and multi-agent orchestration.'
  },
  {
    title: 'AI-Driven Educational Assistant',
    description: 'Voice & text-based AI tutor for personalized learning.'
  },
  {
    title: 'Crop Classification using Satellite Data',
    description: 'High-accuracy ML pipeline for crop mapping.'
  },
  {
    title: 'Voice-Based Conversational Assistant',
    description: 'Speech-to-text and LLM integration for real-time Q&A in English & Urdu.'
  }
];

const CodeShowcase = () => {
  const [selectedFeature, setSelectedFeature] = useState(features[0].title);

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-center text-3xl font-bold mb-2">
        <span className="text-white">Code </span>
        <span className="text-purple-500">Showcase</span>
      </h2>
      <p className="text-center text-gray-400 mb-10">
        Explore my coding style through interactive snippets.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Feature List */}
        <div className="space-y-4">
          {features.map((feature) => (
            <button
              key={feature.title}
              onClick={() => setSelectedFeature(feature.title)}
              className={`w-full text-left border p-4 rounded-xl transition hover:shadow-lg 
                ${selectedFeature === feature.title
                  ? 'bg-purple-600 text-white border-purple-400 shadow-purple-500/30'
                  : 'bg-zinc-900 text-gray-300 border-zinc-700'}`}
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </button>
          ))}
        </div>

        {/* Code Display */}
        <motion.div
          key={selectedFeature}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-zinc-900 rounded-xl overflow-hidden shadow-xl border border-zinc-800"
        >
          <div className="flex items-center justify-between bg-zinc-800 px-4 py-2 text-sm text-white font-mono">
            <span className="text-purple-400">{selectedFeature.replace(/\s+/g, '')}.ts</span>
            <span className="text-gray-500">~/projects/portfolio</span>
          </div>
          <pre className="p-4 overflow-x-auto text-sm text-gray-200 font-mono leading-relaxed whitespace-pre-wrap">
            {codeSnippets[selectedFeature]}
          </pre>
        </motion.div>
      </div>
    </section>
  );
};

export default CodeShowcase;