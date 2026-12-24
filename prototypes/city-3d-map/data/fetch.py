import os, time, urllib.request, urllib.error, sys
UA = {"User-Agent": "roman3d-prototype/0.1 (static prototype data prep)"}
os.makedirs("raw", exist_ok=True)
count = [0]
def fetch(name, w, s, e, n, depth=0):
    fn = f"raw/{name}_{w:.5f}_{s:.5f}_{e:.5f}_{n:.5f}.osm"
    if os.path.exists(fn) and os.path.getsize(fn) > 1000:
        return
    url = f"https://api.openstreetmap.org/api/0.6/map?bbox={w},{s},{e},{n}"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
            data = r.read()
        open(fn, "wb").write(data)
        count[0] += 1
        print("ok", fn, len(data), flush=True)
        time.sleep(1)
    except urllib.error.HTTPError as ex:
        msg = ex.read().decode(errors="ignore")
        if ex.code == 400 and "too many nodes" in msg and depth < 6:
            if (e - w) >= (n - s):
                m = (w + e) / 2
                fetch(name, w, s, m, n, depth + 1); fetch(name, m, s, e, n, depth + 1)
            else:
                m = (s + n) / 2
                fetch(name, w, s, e, m, depth + 1); fetch(name, w, m, e, n, depth + 1)
        else:
            print("ERR", ex.code, msg[:200], url, flush=True); time.sleep(5)
name = sys.argv[1]
w, s, e, n = map(float, sys.argv[2:6])
fetch(name, w, s, e, n)
print("done", count[0])
