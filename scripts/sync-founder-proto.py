"""Copy content/founders.ts (the site's country data) into the Design prototype files, so both stay identical.
Usage: python3 scripts/sync-founder-proto.py <prototype project folder>"""
import json, re, sys
P = sys.argv[1].rstrip('/') + '/'
SRC = open('content/founders.ts').read()
C = json.loads(SRC.split('export const countries: Country[] = ')[1].strip().rstrip(';'))
js = lambda o: json.dumps(o, ensure_ascii=False)
WITH_THE = ["United Kingdom", "Netherlands", "Czech Republic", "UAE"]
the = lambda n: "the " + n if n in WITH_THE else n
for x in C: x["the"] = the(x["name"])
HELPER = "const theName = (n) => (%s.includes(n) ? 'the ' + n : n);\n" % json.dumps(WITH_THE)

def grammar(s):
    """Country names inside sentences get "the" where needed (the United Kingdom, the Netherlands)."""
    if 'const theName = ' not in s:
        i = s.index('class Component extends DCLogic'); s = s[:i] + HELPER + s[i:]
    s = re.sub(r"((?:in|to|for) ' \+ )(c\.name|country|best\[0\]\.country)\b", r"\1theName(\2)", s)
    s = re.sub(r"\b(in|to|for) \{\{(c|cc)\.name\}\}", r"\1 {{\2.the}}", s)
    s = s.replace("in {{topName}}", "in {{topThe}}")
    if "in {{topThe}}" in s and "topThe:" not in s:
        s = s.replace("topName: best[0] ? best[0].country : '',", "topName: best[0] ? best[0].country : '', topThe: best[0] ? theName(best[0].country) : '',")
    return s

def swap_array(s, start_marker, new, closer=None):
    """Replace the JS literal that starts at start_marker (e.g. 'const C = [') up to its matching bracket and the ';'."""
    i = s.index(start_marker); k = i + len(start_marker) - 1
    depth, q, j = 0, None, k
    while True:
        ch = s[j]
        if q:
            if ch == '\\': j += 1
            elif ch == q: q = None
        elif ch in '"\'`': q = ch
        elif ch in '[{': depth += 1
        elif ch in ']}':
            depth -= 1
            if depth == 0: break
        j += 1
    end = j + 1 + (1 if s[j + 1] == ';' else 0)
    return s[:i] + new + s[end:]

TYPE_OLD = re.compile(r"\(?\[('[A-Za-z ]+',? ?)+\]\.includes\((x|c)\.name\) \? 'Self-employed' : (x|c)\.inv >= 100000 \? 'Investment' : 'Startup'\)?")
def fix_type(s):
    s = TYPE_OLD.sub(lambda m: "(%s.routeType || (%s.inv >= 100000 ? 'Investment' : 'Startup'))" % (m.group(2), m.group(2)), s)
    return re.sub(r"type: (x|c)\.inv >= 100000 \? 'Investment' : 'Startup'", lambda m: "type: (%s.routeType || (%s.inv >= 100000 ? 'Investment' : 'Startup'))" % (m.group(1), m.group(1)), s)

# Country page: the full records
f = P + 'FounderCountry.dc.html'; s = open(f).read()
i = s.index('const C = ') + len('const C = '); _, end = json.JSONDecoder().raw_decode(s[i:])
s = s[:i] + json.dumps(C, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + s[i + end:]
open(f, 'w').write(grammar(fix_type(s)))

# Move & build: C (route, costs, tax), EX (staying), M (ranking facts + other routes), ALT_STAY
f = P + 'FounderVisa.dc.html'; s = open(f).read()
keys = ['name', 'the', 'route', 'who', 'inv', 'invNote', 'fee', 'setup', 'acct', 'time', 'valid', 'pr', 'cit', 'retained', 'pit', 'div', 'need', 'pros', 'cons', 'routeType', 'region']
rows = ',\n'.join('      ' + js({k: x[k] for k in keys if k in x}) for x in C)
s = swap_array(s, 'const C = [', 'const C = [\n' + rows + '\n    ];', '\n    ];')
ex = {x['name']: {k: x[k] for k in ['renew', 'stay', 'stayDays', 'citizen', 'citYears', 'dual', 'lang']} for x in C}
s = swap_array(s, 'const EX = {', 'const EX = ' + js(ex) + ';')
m = {x['name']: {'pr': x['prYears'], 'en': x['english'], 'eu': x['eu'], 'alts': [[a['type'], a['name'], a['inv'], a['prYears'], a['open'], a['note']] for a in x['alts']]} for x in C}
s = swap_array(s, 'const M = {', 'const M = ' + js(m) + ';', '\n    };')
stay = {}
for x in C:
    for a in x['alts']: stay[a['name']] = [a['stay'], a['stayDays']]
s = swap_array(s, 'const ALT_STAY = {', 'const ALT_STAY = ' + js(stay) + ';')
open(f, 'w').write(grammar(fix_type(s)))

# Founder hub cost calculator
f = P + 'FounderHub.dc.html'; s = open(f).read()
hub = [{'name': x['name'], 'the': x['the'], 'inc': x['cost']['inc'], 'legal': x['cost']['legal'], 'fee': x['fee'], 'office': x['cost']['office'], 'acct': x['cost']['acct'], 'pay': x['cost']['pay'], 'cit': x['cit'], **({'retained': True} if x.get('retained') else {}), 'permit': x['cost']['permit'], 'pr': x['pr'], 'family': x['cost']['family'], 'market': x['cost']['market'], 'pit': x['pit']} for x in C]
s = swap_array(s, 'const C = [', 'const C = [\n' + ',\n'.join('      ' + js(h) for h in hub) + '\n    ];', '\n    ];')
open(f, 'w').write(grammar(s))

f = P + 'AdminFounders.dc.html'; s = open(f).read(); open(f, 'w').write(fix_type(s))
print('synced', len(C), 'countries')
