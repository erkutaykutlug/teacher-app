# Teacher App — GPT-2 Classification Agents

Two GPT-2 124M finetuned classification agents for the teacher app curriculum.

## Agents

### Agent 1 — Topic Explainer (`agent1_topic_explainer.ipynb`)
Classifies whether a `conceptText` passage is appropriate for a given grade level.
- **Classes**: `0=too_easy`, `1=appropriate`, `2=too_hard`
- **Input**: `"Grade {g}: {conceptText}"`

### Agent 2 — Wrong Answer Classifier (`agent2_wrong_answer.ipynb`)
Classifies the error type from a (question, correct answer, wrong answer) triple.
- **Classes**: `0=off_by_one`, `1=sign_error`, `2=place_value_error`, `3=conceptual`, `4=other`
- **Input**: `"Q: {prompt} Correct: {answer}. Student answered: {wrong}."`

## Architecture
Both agents use the ch06 approach from *Build a Large Language Model From Scratch* (Sebastian Raschka):

```
GPTModel (124M)
├── tok_emb       Embedding(50257, 768)          ❄ frozen
├── pos_emb       Embedding(1024, 768)            ❄ frozen
├── drop_emb      Dropout(0.0)
├── trf_blocks    Sequential × 12
│   ├── [0..10]   TransformerBlock               ❄ frozen
│   └── [11]      TransformerBlock               🔥 trainable
│       ├── norm1     LayerNorm(768)
│       ├── att       MultiHeadAttention
│       │   ├── W_query   Linear(768→768, bias)
│       │   ├── W_key     Linear(768→768, bias)
│       │   ├── W_value   Linear(768→768, bias)
│       │   └── out_proj  Linear(768→768)
│       ├── norm2     LayerNorm(768)
│       └── ff        FeedForward
│           ├── Linear(768→3072)
│           ├── GELU
│           └── Linear(3072→768)
├── final_norm    LayerNorm(768)                  🔥 trainable
└── out_head      Linear(768→3, bias=False)       🔥 trainable  ← Agent 1
                  Linear(768→5, bias=False)       🔥 trainable  ← Agent 2
```

Each `TransformerBlock` uses **pre-norm** (LayerNorm before attention and FFN).
The causal mask is a registered buffer — upper-triangular, applied before softmax.
Trainable parameters: ~7M / 124M (5.7%)

**Training config**: AdamW, lr=5e-5, weight_decay=0.1, batch=8, epochs=5

## Setup

### 1. Install Python dependencies
```bash
cd model/
pip install -r requirements.txt
```

### 2. Export curriculum data
From the repo root:
```bash
node server/node_modules/.bin/tsx --tsconfig model/scripts/tsconfig.export.json model/scripts/export_curriculum.ts
```
This writes `model/data/curriculum.json`.

### 3. Run notebooks
```bash
cd model/
jupyter notebook
```
Open `agent1_topic_explainer.ipynb` or `agent2_wrong_answer.ipynb` and run all cells.

GPT-2 weights (~500 MB) download automatically on first run to `model/gpt2/124M/`.

## File Structure
```
model/
├── requirements.txt
├── README.md
├── scripts/
│   ├── tsconfig.export.json
│   └── export_curriculum.ts
├── data/                        # generated, gitignored
├── utils/
│   ├── gpt_download.py          # GPT-2 weight downloader
│   ├── gpt_model.py             # GPTModel architecture
│   ├── dataset.py               # TextClassificationDataset
│   └── wiki_fetch.py            # Wikipedia augmentation utility
├── checkpoints/                 # saved models, gitignored
│   ├── agent1/
│   └── agent2/
├── agent1_topic_explainer.ipynb
└── agent2_wrong_answer.ipynb
```

## Checkpoints (gitignored)
- `checkpoints/agent1/best_model.pt` — best val-accuracy checkpoint
- `checkpoints/agent1/final_model.pt` — after last epoch
- `checkpoints/agent2/best_model.pt`
- `checkpoints/agent2/final_model.pt`
