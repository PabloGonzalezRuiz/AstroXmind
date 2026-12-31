import json, ipaddress as I, math, collections
from pathlib import Path
qs=json.loads(Path("systems-lab/generated-test.json").read_text())
count=collections.Counter()
for q in qs:
    t,d=q["type"],q["data"]
    a=q["options"][q["correctIndex"]]["text"]
    if t=="mask": expected=str(I.IPv4Network("0.0.0.0/"+str(d["p"])).netmask)
    elif t=="prefix": expected="/"+str(I.IPv4Network("0.0.0.0/"+d["mask"]).prefixlen)
    elif t in ["network","broadcast","range","capacity","same"]:
        n=I.IPv4Network(f'{d.get("ip","0.0.0.0")}/{d["p"]}',strict=False)
        if t=="network": expected=str(n.network_address)
        elif t=="broadcast": expected=str(n.broadcast_address)
        elif t=="range": expected=f"{n.network_address+1} – {n.broadcast_address-1}"
        elif t=="capacity": expected=str(n.num_addresses-2)
        else:
            valid=[o["text"] for o in q["options"] if I.IPv4Address(o["text"]) in n and I.IPv4Address(o["text"]) not in [n.network_address,n.broadcast_address,I.IPv4Address(d["ip"])]]
            assert len(valid)==1,(q, valid)
            expected=valid[0]
    elif t=="need": expected="/"+str(max(p for p in range(31) if I.IPv4Network("0.0.0.0/"+str(p)).num_addresses-2>=d["hosts"]))
    elif t=="split": expected="/"+str(d["parentPrefix"]+int(math.log2(d["count"])))
    elif t=="summary":
        collapsed=list(I.collapse_addresses([I.IPv4Network(f'{d["net"]}/{d["childPrefix"]}'),I.IPv4Network(f'{d["second"]}/{d["childPrefix"]}')]))
        assert len(collapsed)==1
        expected=str(collapsed[0])
    elif t=="vlsm":
        parent=I.IPv4Network(f'{d["parent"]}/{d["parentPrefix"]}'); pointer=parent.network_address
        for h in d["requirements"]:
            p=max(p for p in range(31) if 2**(32-p)-2>=h); n=I.IPv4Network(f'{pointer}/{p}',strict=True)
            assert n.subnet_of(parent)
            pointer=n.broadcast_address+1
        expected=str(n)
    elif t=="route":
        addr=I.IPv4Address(d["ip"]); candidates=[(I.IPv4Network(o["prefix"]).prefixlen,o["gateway"]) for o in d["routes"] if addr in I.IPv4Network(o["prefix"])]
        expected=max(candidates)[1]
    elif t=="special": expected="2" if d["context"]=="point-to-point" else "1"
    else: raise AssertionError(t)
    assert a==expected,(t,d,a,expected)
    count[t]+=1
print(json.dumps({"oracle":"Python ipaddress; independent expected arithmetic/selection","verified":sum(count.values()),"byType":dict(count)},ensure_ascii=False))
