"""
Shared dataset utilities for GPT-2 classification agents.
"""

import json
import tiktoken
import torch
from torch.utils.data import Dataset, DataLoader


class TextClassificationDataset(Dataset):
    """
    Loads JSONL files with {"text": str, "label": int} records.
    Tokenizes with tiktoken GPT-2 encoder.
    Pads/truncates to max_length using token 50256 (endoftext).
    """

    PAD_TOKEN_ID = 50256  # GPT-2 <|endoftext|>

    def __init__(self, jsonl_path: str, max_length: int = 256):
        self.max_length = max_length
        self.tokenizer = tiktoken.get_encoding("gpt2")
        self.data: list[tuple[list[int], int]] = []

        with open(jsonl_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                record = json.loads(line)
                tokens = self.tokenizer.encode(record["text"])
                # Truncate
                tokens = tokens[:max_length]
                # Pad
                tokens += [self.PAD_TOKEN_ID] * (max_length - len(tokens))
                self.data.append((tokens, record["label"]))

    def __len__(self) -> int:
        return len(self.data)

    def __getitem__(self, idx: int) -> tuple[torch.Tensor, torch.Tensor]:
        tokens, label = self.data[idx]
        return torch.tensor(tokens, dtype=torch.long), torch.tensor(label, dtype=torch.long)


def make_dataloader(
    jsonl_path: str,
    max_length: int = 256,
    batch_size: int = 8,
    shuffle: bool = True,
    num_workers: int = 0,
) -> DataLoader:
    """
    Convenience factory: creates TextClassificationDataset and wraps in DataLoader.
    """
    dataset = TextClassificationDataset(jsonl_path, max_length=max_length)
    return DataLoader(
        dataset,
        batch_size=batch_size,
        shuffle=shuffle,
        num_workers=num_workers,
        drop_last=False,
    )
