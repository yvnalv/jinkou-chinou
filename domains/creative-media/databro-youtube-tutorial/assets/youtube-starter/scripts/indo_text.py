"""Spell Indonesian numbers and count syllables, for timing estimates and forced alignment."""
import re

_ONES = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan",
         "sepuluh", "sebelas"]


def spell_int(n: int) -> str:
    if n < 12:
        return _ONES[n]
    if n < 20:
        return f"{_ONES[n - 10]} belas"
    if n < 100:
        t, o = divmod(n, 10)
        return f"{_ONES[t]} puluh" + (f" {_ONES[o]}" if o else "")
    if n < 1000:
        h, r = divmod(n, 100)
        head = "seratus" if h == 1 else f"{_ONES[h]} ratus"
        return head + (f" {spell_int(r)}" if r else "")
    if n < 1_000_000:
        th, r = divmod(n, 1000)
        head = "seribu" if th == 1 else f"{spell_int(th)} ribu"
        return head + (f" {spell_int(r)}" if r else "")
    if n < 1_000_000_000:
        m, r = divmod(n, 1_000_000)
        return f"{spell_int(m)} juta" + (f" {spell_int(r)}" if r else "")
    b, r = divmod(n, 1_000_000_000)
    return f"{spell_int(b)} miliar" + (f" {spell_int(r)}" if r else "")


def spell_number(tok: str) -> str:
    """'71.065' -> thousands separator, '99,9' -> decimal comma (Indonesian style)."""
    tok = tok.replace(".", "")
    if "," in tok:
        a, b = tok.split(",", 1)
        return f"{spell_int(int(a))} koma " + " ".join(_ONES[int(d)] for d in b)
    return spell_int(int(tok))


# code identifiers read aloud as separate words
_SAY = {"gridsearchcv": "grid search si vi", "pca": "pi si ei", "x": "kali", "dataset": "data set", "tunedthresholdclassifiercv": "tuned threshold classifier cv", "f1": "ef wan", "f2": "ef tu", "f1nya": "ef wan nya",
        "fbeta": "ef beta", "pr": "pi ar", "roc": "ar o si", "auc": "a yu si", "vs": "versus",
        "precisionrecalldisplay": "precision recall display",
        # AI engineer repos reel
        "ai": "ei ai", "llm": "el el em", "llms": "el el ems", "gpt": "ji pi ti", "github": "git hab", "linkedin": "linked in"}


def spoken(text: str) -> str:
    text = re.sub(r"[A-Za-z][A-Za-z0-9]*", lambda m: _SAY.get(m.group(0).lower(), m.group(0)), text)
    text = text.replace("%", " persen").replace("_", " ")
    return re.sub(r"\d[\d.]*(?:,\d+)?", lambda m: spell_number(m.group(0).rstrip(".")), text)


def syllables(text: str) -> int:
    words = re.findall(r"[a-zA-Z]+", spoken(text).lower())
    return sum(max(1, len(re.findall(r"[aeiouy]+", w))) for w in words)
