"""Copy content/founders.ts (the site's country data) into the Design prototype files, so both stay identical.
Usage: python3 scripts/sync-founder-proto.py <prototype project folder>"""
import json, re, sys
P = sys.argv[1].rstrip('/') + '/'
SRC = open('content/founders.ts').read()
C = json.loads(SRC.split('export const countries: Country[] = ')[1].strip().rstrip(';'))
js = lambda o: json.dumps(o, ensure_ascii=False)

def swap_array(s, start_marker, new, closer):
    i = s.index(start_marker); j = s.index(closer, i)
    return s[:i] + new + s[j + len(closer):]

TYPE_OLD = re.compile(r"\(?\[('[A-Za-z ]+',? ?)+\]\.includes\((x|c)\.name\) \? 'Self-employed' : (x|c)\.inv >= 100000 \? 'Investment' : 'Startup'\)?")
def fix_type(s):
    s = TYPE_OLD.sub(lambda m: "(%s.routeType || (%s.inv >= 100000 ? 'Investment' : 'Startup'))" % (m.group(2), m.group(2)), s)
    return re.sub(r"type: (x|c)\.inv >= 100000 \? 'Investment' : 'Startup'", lambda m: "type: (%s.routeType || (%s.inv >= 100000 ? 'Investment' : 'Startup'))" % (m.group(1), m.group(1)), s)

# Country page: the full records
f = P + 'FounderCountry.dc.html'; s = open(f).read()
i = s.index('const C = ') + len('const C = '); _, end = json.JSONDecoder().raw_decode(s[i:])
s = s[:i] + json.dumps(C, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + s[i + end:]
open(f, 'w').write(fix_type(s))

# Move & build: C (route, costs, tax), EX (staying), M (ranking facts + other routes), ALT_STAY
f = P + 'FounderVisa.dc.html'; s = open(f).read()
keys = ['name', 'route', 'who', 'inv', 'invNote', 'fee', 'setup', 'acct', 'time', 'valid', 'pr', 'cit', 'retained', 'pit', 'div', 'need', 'pros', 'cons', 'routeType', 'region']
rows = ',\n'.join('      ' + js({k: x[k] for k in keys if k in x}) for x in C)
s = swap_array(s, 'const C = [', 'const C = [\n' + rows + '\n    ];', '\n    ];')
ex = {x['name']: {k: x[k] for k in ['renew', 'stay', 'stayDays', 'citizen', 'citYears', 'dual', 'lang']} for x in C}
s = re.sub(r'const EX = \{.*?\};\n', lambda m: 'const EX = ' + js(ex) + ';\n', s, count=1, flags=re.S)
m = {x['name']: {'pr': x['prYears'], 'en': x['english'], 'eu': x['eu'], 'alts': [[a['type'], a['name'], a['inv'], a['prYears'], a['open'], a['note']] for a in x['alts']]} for x in C}
s = swap_array(s, 'const M = {', 'const M = ' + js(m) + ';', '\n    };')
stay = {}
for x in C:
    for a in x['alts']: stay[a['name']] = [a['stay'], a['stayDays']]
s = re.sub(r'const ALT_STAY = \{.*?\};', lambda mm: 'const ALT_STAY = ' + js(stay) + ';', s, count=1, flags=re.S)
open(f, 'w').write(fix_type(s))

# Founder hub cost calculator
f = P + 'FounderHub.dc.html'; s = open(f).read()
hub = [{'name': x['name'], 'inc': x['cost']['inc'], 'legal': x['cost']['legal'], 'fee': x['fee'], 'office': x['cost']['office'], 'acct': x['cost']['acct'], 'pay': x['cost']['pay'], 'cit': x['cit'], **({'retained': True} if x.get('retained') else {}), 'permit': x['cost']['permit'], 'pr': x['pr'], 'family': x['cost']['family'], 'market': x['cost']['market'], 'pit': x['pit']} for x in C]
s = swap_array(s, 'const C = [', 'const C = [\n' + ',\n'.join('      ' + js(h) for h in hub) + '\n    ];', '\n    ];')
open(f, 'w').write(s)

f = P + 'AdminFounders.dc.html'; s = open(f).read(); open(f, 'w').write(fix_type(s))
print('synced', len(C), 'countries')
