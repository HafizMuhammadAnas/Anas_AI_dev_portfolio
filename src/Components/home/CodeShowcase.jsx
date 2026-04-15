import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileCode2 } from 'lucide-react'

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

app.listen(3000);`,

  'AI-Driven Educational Assistant': `from transformers import Trainer, TrainingArguments
from peft import LoraConfig, get_peft_model

training_args = TrainingArguments(
    output_dir='./results',
    per_device_train_batch_size=8,
    num_train_epochs=3,
    fp16=True,
    logging_steps=50,
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized['train'],
)

trainer.train()
trainer.save_model('./edu-assistant-lora')`,

  'Crop Classification using Satellite Data': `import torch
import torch.nn as nn
from torch.utils.data import DataLoader

class CropClassifier(nn.Module):
    def __init__(self, num_classes: int):
        super().__init__()
        self.backbone = nn.Sequential(
            nn.Conv2d(12, 64, 3, padding=1),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d(1),
        )
        self.head = nn.Linear(64, num_classes)

    def forward(self, x):
        x = self.backbone(x).flatten(1)
        return self.head(x)

model = CropClassifier(num_classes=8).cuda()`,

  'Voice-Based Conversational Assistant': `from faster_whisper import WhisperModel
from openai import OpenAI

client = OpenAI()
whisper = WhisperModel('base', device='cuda', compute_type='float16')

segments, _ = whisper.transcribe('user_audio.wav', language='ur')
user_text = ''.join(s.text for s in segments)

reply = client.chat.completions.create(
    model='gpt-4o-mini',
    messages=[
        {'role': 'system', 'content': 'You are a helpful bilingual assistant.'},
        {'role': 'user', 'content': user_text},
    ],
)
print(reply.choices[0].message.content)`,
}

const features = [
  {
    title: 'Advanced RAG Pipelines',
    description:
      'LLM pipelines with semantic chunking, hybrid retrieval, and production-grade orchestration.',
    file: 'ragPipeline.ts',
  },
  {
    title: 'AI-Driven Educational Assistant',
    description: 'Fine-tuned and LoRA-style training for personalized learning experiences.',
    file: 'train_edu_assistant.py',
  },
  {
    title: 'Crop Classification using Satellite Data',
    description: 'Deep models on multi-band imagery for agriculture and crop mapping.',
    file: 'crop_classifier.py',
  },
  {
    title: 'Voice-Based Conversational Assistant',
    description: 'Speech-to-text plus LLM routing for real-time Q&A in English and Urdu.',
    file: 'voice_pipeline.py',
  },
]

const KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'const',
  'let',
  'var',
  'async',
  'await',
  'return',
  'class',
  'def',
  'if',
  'else',
  'for',
  'in',
  'with',
  'as',
  'try',
  'except',
  'True',
  'False',
  'None',
  'self',
  'super',
  'new',
  'function',
])

function highlightWords(text, keyBase) {
  const wordRe = /(\w+)|(\s+)|([^a-zA-Z0-9_\s])/g
  const out = []
  let m
  let k = 0
  while ((m = wordRe.exec(text)) !== null) {
    const [, word, space, other] = m
    const key = `${keyBase}-${k++}`
    if (word) {
      out.push(
        KEYWORDS.has(word) ? (
          <span key={key} className="text-sky-400">
            {word}
          </span>
        ) : (
          <span key={key} className="text-[#c9d1d9]">
            {word}
          </span>
        )
      )
    } else if (space) {
      out.push(<span key={key}>{space}</span>)
    } else if (other) {
      out.push(
        <span key={key} className="text-[#c9d1d9]">
          {other}
        </span>
      )
    }
  }
  return out
}

function highlightLineCodeOnly(line, lineKey) {
  const stringRe = /('(?:\\.|[^'])*'|"(?:\\.|[^"])*")/g
  const parts = line.split(stringRe)
  return parts.flatMap((part, i) => {
    if (i % 2 === 1) {
      return [
        <span key={`${lineKey}-s-${i}`} className="text-emerald-400/90">
          {part}
        </span>,
      ]
    }
    return highlightWords(part, `${lineKey}-w-${i}`)
  })
}

function highlightLine(line, lineKey) {
  const hash = line.indexOf('#')
  const slash = line.indexOf('//')
  let idx = -1
  if (hash >= 0 && (slash < 0 || hash < slash)) idx = hash
  else if (slash >= 0) idx = slash
  if (idx >= 0) {
    return [
      ...highlightLineCodeOnly(line.slice(0, idx), `${lineKey}-pre`),
      <span key={`${lineKey}-c`} className="text-zinc-500">
        {line.slice(idx)}
      </span>,
    ]
  }
  return highlightLineCodeOnly(line, lineKey)
}

function HighlightedCode({ code }) {
  const lines = code.split('\n')
  return (
    <div className="table w-full border-collapse font-mono text-[13px] leading-[1.65] sm:text-sm">
      {lines.map((line, i) => (
        <div key={i} className="table-row group/line">
          <span className="table-cell w-10 select-none pr-3 text-right align-top text-zinc-600 tabular-nums group-hover/line:text-zinc-500">
            {i + 1}
          </span>
          <span className="table-cell align-top whitespace-pre text-left">
            {highlightLine(line, `L${i}`)}
          </span>
        </div>
      ))}
    </div>
  )
}

const CodeShowcase = () => {
  const [selectedFeature, setSelectedFeature] = useState(features[0].title)
  const selectedMeta = useMemo(
    () => features.find((f) => f.title === selectedFeature) ?? features[0],
    [selectedFeature]
  )
  const code = codeSnippets[selectedFeature] ?? ''

  return (
    <section className="relative py-14 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/80 p-6 shadow-sm dark:border-zinc-800 dark:from-zinc-900/80 dark:to-[#0B0B0F] dark:shadow-none sm:p-8 md:p-10">
        <div className="mb-8 text-center md:mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
            Code{' '}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Snippets from the kind of systems I build—select a topic to preview representative code.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {features.map((feature) => {
              const active = selectedFeature === feature.title
              return (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => setSelectedFeature(feature.title)}
                  className={`relative w-full rounded-2xl border text-left transition-all duration-200 ${
                    active
                      ? 'border-blue-500/50 bg-zinc-100 shadow-md shadow-blue-500/10 ring-1 ring-blue-500/20 dark:border-blue-500/40 dark:bg-zinc-800/90 dark:shadow-blue-500/5'
                      : 'border-zinc-200 bg-zinc-50/80 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700/80 dark:bg-zinc-900/50 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/70'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-1/2 h-9 w-1 -translate-y-1/2 rounded-r-full transition-colors ${
                      active ? 'bg-blue-500' : 'bg-transparent'
                    }`}
                    aria-hidden
                  />
                  <div className="pl-4 pr-4 py-3.5 sm:pl-5">
                    <div className="flex items-start gap-2">
                      <FileCode2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          active ? 'text-blue-500 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'
                        }`}
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <h3
                          className={`text-sm font-semibold sm:text-base ${
                            active
                              ? 'text-zinc-900 dark:text-white'
                              : 'text-zinc-800 dark:text-zinc-200'
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                            active
                              ? 'text-zinc-600 dark:text-zinc-300'
                              : 'text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="min-h-[280px] lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFeature}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d1117] shadow-2xl shadow-black/40"
              >
                <div className="flex shrink-0 items-center gap-3 border-b border-zinc-800/90 bg-[#161b22] px-4 py-2.5">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                  </span>
                  <span className="text-xs font-medium text-zinc-500">anas-portfolio</span>
                  <span className="text-zinc-600">/</span>
                  <span className="truncate font-mono text-xs text-violet-300 sm:text-sm">
                    {selectedMeta.file}
                  </span>
                </div>
                <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-5 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-700 hover:scrollbar-thumb-zinc-600">
                  <HighlightedCode code={code} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CodeShowcase
