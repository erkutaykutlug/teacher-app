"""
Wikipedia fetching utility for dataset augmentation.

Fetches math-related articles per grade level, extracts educational passages
and arithmetic expressions, and generates synthetic grade-scoped math problems.
"""
import json
import math
import random
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

GRADE_ARTICLES: dict[int, list[str]] = {
    1: ['Addition', 'Subtraction', 'Natural_number'],
    2: ['Positional_notation', 'Carry_(arithmetic)', 'Subtraction'],
    3: ['Multiplication', 'Division_(mathematics)', 'Fraction'],
    4: ['Long_multiplication', 'Decimal', 'Long_division'],
    5: ['Fraction', 'Area', 'Volume'],
    6: ['Ratio', 'Integer', 'Proportionality_(mathematics)'],
    7: ['Linear_equation', 'Percentage', 'Elementary_algebra'],
    8: ['Pythagorean_theorem', 'Linear_function', 'Polynomial'],
}

WIKI_API = 'https://en.wikipedia.org/w/api.php'


def fetch_wiki_text(title: str) -> str:
    """Fetch plain-text extract for a Wikipedia article via the API."""
    params = urllib.parse.urlencode({
        'action': 'query',
        'prop': 'extracts',
        'explaintext': '1',
        'titles': title.replace('_', ' '),
        'format': 'json',
        'redirects': '1',
    })
    url = f'{WIKI_API}?{params}'
    req = urllib.request.Request(
        url,
        headers={'User-Agent': 'teacher-app/1.0 (educational)'},
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode('utf-8'))
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError) as e:
        print(f'  Warning: could not fetch "{title}": {e}')
        return ''

    pages = data.get('query', {}).get('pages', {})
    for page in pages.values():
        return page.get('extract', '')
    return ''


def clean_text(text: str) -> str:
    """Remove citation markers, section headers, and normalize whitespace."""
    text = re.sub(r'\[\d+\]', '', text)
    text = re.sub(r'\[note \d+\]', '', text)
    text = re.sub(r'\[citation needed\]', '', text, flags=re.IGNORECASE)
    # Remove section headers == ... ==
    text = re.sub(r'={2,}[^=]+=+', '', text)
    text = re.sub(r' {2,}', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()


def extract_passages(text: str, min_len: int = 80, max_len: int = 450) -> list[str]:
    """Split into paragraphs, filter by length and content quality."""
    paragraphs = text.split('\n')
    passages = []
    for para in paragraphs:
        para = para.strip()
        if not para:
            continue
        if para.startswith('=') or para.endswith('='):
            continue
        # Skip symbol-heavy lines (formulae, tables)
        symbol_count = sum(1 for c in para if not (c.isalnum() or c.isspace() or c in '.,;:!?()-+/'))
        if symbol_count / max(len(para), 1) > 0.2:
            continue
        if min_len <= len(para) <= max_len:
            passages.append(para)
    return passages


_ARITH_RE = re.compile(r'(\d+)\s*([+\-\u2212\u00d7\u00f7])\s*(\d+)\s*=\s*(\d+)')
_OP_MAP = {'+': '+', '-': '-', '\u2212': '-', '\u00d7': '*', '\u00f7': '/'}


def extract_arithmetic(text: str) -> list[dict]:
    """
    Find expressions of the form a OP b = c, verify them, deduplicate.
    Returns list of {prompt, answer, op}.
    """
    seen: set[str] = set()
    results = []
    for m in _ARITH_RE.finditer(text):
        a_str, op_sym, b_str, c_str = m.group(1), m.group(2), m.group(3), m.group(4)
        a, b, c = int(a_str), int(b_str), int(c_str)
        py_op = _OP_MAP[op_sym]

        try:
            if py_op == '+':
                expected = a + b
                prompt = f'What is {a} + {b}?'
            elif py_op == '-':
                expected = a - b
                prompt = f'What is {a} - {b}?'
            elif py_op == '*':
                expected = a * b
                prompt = f'What is {a} \u00d7 {b}?'
            elif py_op == '/':
                if b == 0 or a % b != 0:
                    continue
                expected = a // b
                prompt = f'What is {a} \u00f7 {b}?'
            else:
                continue
        except Exception:
            continue

        if expected != c:
            continue

        key = f'{prompt}:{c}'
        if key in seen:
            continue
        seen.add(key)
        results.append({'prompt': prompt, 'answer': c, 'op': py_op})

    return results


def gen_wrong_answers(correct: int, n: int = 3) -> list[int]:
    """Generate plausible wrong answers near `correct`."""
    candidates = [
        correct + 1,
        correct - 1,
        correct + 10,
        correct - 10,
        correct * 2,
        correct + 5,
        correct - 5,
    ]
    wrong: list[int] = []
    seen = {correct}
    for c in candidates:
        if c not in seen and c >= 0:
            wrong.append(c)
            seen.add(c)
        if len(wrong) == n:
            break
    # Fill remaining if needed
    offset = 100
    while len(wrong) < n:
        c = correct + offset
        if c not in seen:
            wrong.append(c)
            seen.add(c)
        offset += 100
    return wrong[:n]


def gen_grade_problems(grade: int, n: int = 60, seed: int = 42) -> list[tuple[str, int]]:
    """Generate synthetic (prompt, answer) pairs scoped to the given grade."""
    rng = random.Random(seed + grade)
    problems: list[tuple[str, int]] = []

    if grade == 1:
        while len(problems) < n:
            a = rng.randint(0, 10)
            b = rng.randint(0, 10)
            if rng.random() < 0.5:
                if a + b <= 20:
                    problems.append((f'What is {a} + {b}?', a + b))
            else:
                hi, lo = max(a, b), min(a, b)
                problems.append((f'What is {hi} - {lo}?', hi - lo))

    elif grade == 2:
        while len(problems) < n:
            a = rng.randint(10, 99)
            b = rng.randint(10, 99)
            if rng.random() < 0.5:
                problems.append((f'What is {a} + {b}?', a + b))
            else:
                hi, lo = max(a, b), min(a, b)
                problems.append((f'What is {hi} - {lo}?', hi - lo))

    elif grade == 3:
        while len(problems) < n:
            a = rng.randint(2, 9)
            b = rng.randint(2, 9)
            problems.append((f'What is {a} \u00d7 {b}?', a * b))

    elif grade == 4:
        while len(problems) < n:
            a = rng.randint(10, 99)
            b = rng.randint(2, 9)
            problems.append((f'What is {a} \u00d7 {b}?', a * b))

    elif grade == 5:
        while len(problems) < n:
            d = rng.randint(2, 12)
            a = rng.randint(1, d - 1)
            b = rng.randint(1, d - 1)
            total_num = a + b
            g = math.gcd(total_num, d)
            if g == d:  # whole-number result
                answer = total_num // d
                problems.append((f'What is {a}/{d} + {b}/{d}?', answer))

    elif grade == 6:
        while len(problems) < n:
            a = rng.randint(-20, 20)
            b = rng.randint(-20, 20)
            if rng.random() < 0.5:
                problems.append((f'What is {a} + {b}?', a + b))
            else:
                problems.append((f'What is {a} - {b}?', a - b))

    elif grade == 7:
        while len(problems) < n:
            pct = rng.choice([10, 20, 25, 50, 75])
            y = rng.choice([20, 40, 60, 80, 100, 120, 200])
            answer = (pct * y) // 100
            if answer * 100 == pct * y:
                problems.append((f'What is {pct}% of {y}?', answer))

    elif grade == 8:
        triples = [(3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17)]
        while len(problems) < n:
            a, b, c = rng.choice(triples)
            choice = rng.randint(0, 2)
            if choice == 0:
                problems.append(
                    (f'In a right triangle with legs {a} and {b}, what is the hypotenuse?', c)
                )
            elif choice == 1:
                problems.append(
                    (f'In a right triangle with legs {b} and {a}, what is the hypotenuse?', c)
                )
            else:
                problems.append(
                    (f'In a right triangle with hypotenuse {c} and one leg {a}, what is the other leg?', b)
                )

    return problems[:n]


def load_or_fetch(data_dir: Path, force: bool = False) -> dict:
    """
    Load cached wiki_data.json if present, otherwise fetch from Wikipedia and save.
    Returns {'passages': [...], 'arithmetic': [...]}.
    """
    cache_path = data_dir / 'wiki_data.json'

    if not force and cache_path.exists():
        print(f'Loading cached wiki data from {cache_path} ...')
        with open(cache_path) as f:
            return json.load(f)

    print('Fetching Wikipedia articles ...')
    data_dir.mkdir(parents=True, exist_ok=True)

    all_passages: list[dict] = []
    all_arithmetic: list[dict] = []

    for grade, titles in GRADE_ARTICLES.items():
        for title in titles:
            print(f'  Grade {grade}: {title}')
            raw = fetch_wiki_text(title)
            if not raw:
                continue
            text = clean_text(raw)

            passages = extract_passages(text)
            for p in passages:
                all_passages.append({'grade': grade, 'title': title, 'passage': p})

            arith = extract_arithmetic(text)
            for a in arith:
                all_arithmetic.append({'grade': grade, 'title': title, **a})

    result = {'passages': all_passages, 'arithmetic': all_arithmetic}

    with open(cache_path, 'w') as f:
        json.dump(result, f, indent=2)

    print(
        f'Saved {len(all_passages)} passages and {len(all_arithmetic)} '
        f'arithmetic entries to {cache_path}'
    )
    return result
