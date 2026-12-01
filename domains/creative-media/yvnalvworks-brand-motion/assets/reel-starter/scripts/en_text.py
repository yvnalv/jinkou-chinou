"""Turn written English into the words a person says, for timing estimates and forced alignment.

MMS forced alignment matches letters to sound, so every caption word must be spelled the way it is
spoken: "3,000" -> "three thousand", "GPT-4o" -> "gee pee tee four oh", "25%" -> "twenty five percent",
"LLM" -> "el el em". Acronyms of 2 to 5 capitals are read letter by letter unless they are in
SAID_AS_WORD (RAG, NASA). Add reel-specific readings to SAY.

  spoken("Your six-word question cost 3,000 tokens")  -> "Your six word question cost three thousand tokens"
  romanize("GPT-4o")                                   -> "geepeeteefouroh"  (one aligner token, a-z and ')
  syllables("strawberry")                              -> 3
"""
import re

ONES = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
        "sixteen seventeen eighteen nineteen").split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
LETTER = {"a": "ay", "b": "bee", "c": "see", "d": "dee", "e": "ee", "f": "ef", "g": "gee", "h": "aitch",
          "i": "eye", "j": "jay", "k": "kay", "l": "el", "m": "em", "n": "en", "o": "oh", "p": "pee",
          "q": "cue", "r": "ar", "s": "es", "t": "tee", "u": "you", "v": "vee", "w": "double you",
          "x": "ex", "y": "why", "z": "zee"}

# Capitalized words people say as a word, not letter by letter.
SAID_AS_WORD = {"rag", "nasa", "json", "onnx", "yaml", "gif", "jpeg", "png", "covid", "lora", "qlora",
                "scada", "lidar", "radar", "ram", "rom", "wifi", "nato"}

# Fixed readings (lowercase key). Extend per reel for names and product terms.
SAY = {
    "gpt-4o": "gee pee tee four oh", "gpt4o": "gee pee tee four oh", "4o": "four oh",
    "sql": "sequel", "vs": "versus", "e.g": "for example", "i.e": "that is", "etc": "et cetera",
    "github": "git hub", "pytorch": "pie torch", "numpy": "num pie", "jupyter": "jupiter",
    "jupyterlab": "jupiter lab", "yolo": "yo lo", "opencv": "open see vee", "tensorrt": "tensor ar tee",
    "deepstream": "deep stream", "langchain": "lang chain", "autogen": "auto gen", "huggingface": "hugging face",
    "&": "and", "+": "plus", "=": "equals", "@": "at", "#": "number", "/": "slash",
    "2d": "two dee", "3d": "three dee", "x": "times",
}


def number_words(num: str) -> str:
    """Say a written number: 66 -> sixty six, 0.25 -> zero point two five, 2026 -> twenty twenty six,
    2005 -> two thousand five, 3000 -> three thousand, 124657 -> one hundred twenty four thousand six
    hundred fifty seven. Commas as thousands separators are fine ("3,000")."""
    num = num.replace(",", "")
    whole, _, frac = num.partition(".")
    n = int(whole) if whole else 0

    def below_1000(k):
        if k < 20:
            return ONES[k]
        if k < 100:
            return TENS[k // 10] + ("" if k % 10 == 0 else " " + ONES[k % 10])
        rest = k % 100
        return ONES[k // 100] + " hundred" + ("" if rest == 0 else " " + below_1000(rest))

    if not whole:
        said = ""
    elif 1100 <= n < 10000 and n % 1000 != 0 and not (2000 <= n < 2010) and len(whole) == 4:
        hi, lo = divmod(n, 100)  # years and other four-digit numbers: 1984, 2026
        said = below_1000(hi) + " " + ("hundred" if lo == 0 else ("oh " + ONES[lo]) if lo < 10 else below_1000(lo))
    else:
        parts, scale = [], ["", " thousand", " million", " billion"]
        i = 0
        while n > 0 or not parts:
            n, k = divmod(n, 1000)
            if k or not parts and n == 0:
                parts.insert(0, below_1000(k) + scale[i])
            i += 1
            if n == 0:
                break
        said = " ".join(p for p in parts if p)
    if frac:
        said = (said + " point " + " ".join(ONES[int(d)] for d in frac)).strip()
    return said


def _word(tok: str) -> str:
    low = tok.lower()
    if low in SAY:
        return SAY[low]
    if re.fullmatch(r"\d[\d,]*(\.\d+)?", tok):
        return number_words(tok)
    m = re.fullmatch(r"(\d[\d,]*(?:\.\d+)?)(%|k|m|b|x|s)?", low)
    if m:  # 25% 10k 3x 1990s
        tail = {"%": " percent", "k": " thousand", "m": " million", "b": " billion", "x": " times", "s": "s"}.get(m.group(2) or "", "")
        return number_words(m.group(1)) + tail
    if re.fullmatch(r"[A-Z]{2,5}s?", tok) and low.rstrip("s") not in SAID_AS_WORD:
        plural = tok.endswith("s") and tok[:-1].isupper() and len(tok) > 2
        core = tok[:-1] if plural else tok
        return " ".join(LETTER[c] for c in core.lower()) + ("s" if plural else "")
    return tok


def spoken(text: str) -> str:
    """Written text -> spoken words (punctuation kept where it does not change the sound)."""
    text = text.replace("%", "% ").replace("&", " & ")
    out = []
    for raw in text.split():
        core = raw.strip(".,!?;:\"()[]")
        if not core:
            continue
        if core.lower() in SAY:
            out.append(SAY[core.lower()])
            continue
        pieces = re.split(r"[-_/]", core) if not re.fullmatch(r"\d[\d,]*\.\d+", core) else [core]
        out.extend(_word(p) for p in pieces if p)
    return " ".join(out)


def romanize(word: str) -> str:
    """One written word -> its spoken letters for the aligner (a-z and apostrophe only)."""
    return re.sub(r"[^a-z']", "", spoken(word).lower())


def words_of(text: str) -> list[str]:
    """Spoken aligner words of a caption cue (each written word may become several spoken words)."""
    return [w for w in (re.sub(r"[^a-z']", "", x) for x in spoken(text).lower().split()) if w]


def syllables(text: str) -> int:
    total = 0
    for w in re.findall(r"[a-z']+", spoken(text).lower()):
        w = w.replace("'", "")
        n = len(re.findall(r"[aeiouy]+", w))
        if w.endswith("e") and not w.endswith(("le", "ee")) and n > 1:
            n -= 1  # silent e: make, name
        total += max(1, n)
    return total


if __name__ == "__main__":
    for s in ["Your six-word question just cost 3,000 tokens.", "a GPT-4o tokenizer, 25% more", "LLMs and RAG in 2026",
              "lessons 08 and 15", "124,657 stars", "0.25 seconds", "the API vs SQL"]:
        print(f"{s!r:45} -> {spoken(s)!r}  ({syllables(s)} syl)")
