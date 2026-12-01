"""ui-pattern-atlas 저장소(MIT)의 패턴 메타데이터 · 가이드를 JSON 으로 뽑는다. 저장소 코드는 실행하지 않고 글자로만 읽는다."""
import json, re, sys
from pathlib import Path

repo = Path(sys.argv[1])
out = Path(sys.argv[2])
cat_dir = repo / "src/entities/pattern/catalog"

STR = r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`'


def unq(s):
    s = s[1:-1]
    return s.replace('\\"', '"').replace("\\'", "'").replace("\\n", " ")


def field(src, key):
    m = re.search(rf"\b{key}:\s*((?:{STR})(?:\s*\+\s*(?:{STR}))*)", src)
    if not m:
        return None
    return "".join(unq(x) for x in re.findall(STR, m.group(1)))


def block(src, key):
    m = re.search(rf"\b{key}:\s*\[", src)
    if not m:
        return None
    i, depth = m.end(), 1
    while depth and i < len(src):
        c = src[i]
        if c in "\"'`":
            mm = re.compile(STR).match(src, i)
            i = mm.end() if mm else i + 1
            continue
        depth += c == "["
        depth -= c == "]"
        i += 1
    return src[m.end(): i - 1]


def strings(b):
    return [unq(x) for x in re.findall(STR, b)] if b else []


def alts(b):
    res = []
    for obj in re.findall(r"\{([^{}]*)\}", b or ""):
        res.append({k: field(obj, k) for k in ("name", "slug", "reason")})
    return res


items = []
for d in sorted(p for p in cat_dir.iterdir() if p.is_dir()):
    meta = None
    for f in d.glob("*.ts*"):
        t = f.read_text(encoding="utf-8")
        if re.search(r'\bcategory:\s*"', t) and "slug:" in t:
            meta = t
            break
    if not meta:
        continue
    g = (d / "guide.ts").read_text(encoding="utf-8") if (d / "guide.ts").exists() else ""
    items.append({
        "slug": field(meta, "slug"),
        "name": field(meta, "name"),
        "nameKo": field(meta, "nameKo"),
        "category": field(meta, "category"),
        "summary": field(meta, "summary"),
        "description": field(meta, "description"),
        "aliases": strings(block(meta, "aliases")),
        "whenToUse": strings(block(g, "whenToUse")),
        "whenNotToUse": strings(block(g, "whenNotToUse")),
        "alternatives": alts(block(g, "alternatives")),
        "accessibility": strings(block(g, "accessibility")),
        "component": bool(re.search(r"shared/ui/patterns/", meta)),
    })
out.write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
from collections import Counter
print(len(items), Counter(i["category"] for i in items).most_common())
print("guide 없음:", sum(1 for i in items if not i["whenToUse"]))
