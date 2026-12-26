"""Small independent definitions of the transformations used in combined tasks."""
from itertools import accumulate, groupby
from math import isqrt


def reference(name, a):
    n = len(a)
    ids = range(n)
    if name == 'ledger':
        return list(accumulate(a))
    if name == 'changes':
        return [y-x for x,y in zip(a,a[1:])]
    if name == 'packets':
        return [len(list(g)) for _,g in groupby(a)]
    if name == 'records':
        return [x for i,x in enumerate(a) if not i or max(a[:i])<x]
    if name == 'revisit':
        return [next((i-j for j in reversed(range(i)) if a[j]==a[i]),0) for i in ids]
    if name == 'votes':
        return [a[:i+1].count(a[i]) for i in ids]
    if name == 'undo':
        live = []
        for x in a:
            if x:
                live.append(x)
            elif live:
                live.pop()
        return live
    if name == 'backlog':
        net = list(accumulate((x-3 for x in a),initial=0))
        return [net[i+1]-min(net[:i+2]) for i in ids]
    if name == 'span':
        return [sum(max(a[j:i+1])<=a[i] for j in range(i+1)) for i in ids]
    if name == 'rebound':
        return [next((x-a[i] for x in a[i+1:] if x>a[i]),0) for i in ids]
    if name == 'basin':
        return [min(max(a[:i+1]),max(a[i:]))-a[i] for i in ids]
    if name == 'duels':
        return [x-y for x,y in zip(a[:n//2], reversed(a))]
    if name in ('depth','mass','layers'):
        chains = []
        for i in ids:
            path = [i]
            while path[-1]:
                path.append(a[path[-1]])
            chains.append(path)
        depth = [len(c)-1 for c in chains]
        if name == 'depth':
            return depth
        if name == 'mass':
            return [sum(i in c for c in chains) for i in ids]
        return [depth.count(d) for d in sorted(set(depth))]
    if name == 'walk':
        path = []
        i = 0
        while i in ids and i not in path:
            path.append(i)
            i = a[i]
        return path
    if name == 'rings':
        cycles = []
        for i in ids:
            cycle = [i]
            while a[cycle[-1]]!=i:
                cycle.append(a[cycle[-1]])
            if min(cycle)==i:
                cycles.append(len(cycle))
        return cycles
    if name in ('network','roads','release','squares','islands','gridpath','spiral'):
        side = isqrt(n)
        assert side*side==n
        points = range(side)
        rows = [a[i*side:i*side+side] for i in points]
        if name in ('network','roads'):
            # Compute all-pairs distances for the tiny input, then take row zero.
            dist = [[0 if i==j else (rows[i][j] or float('inf')) for j in points] for i in points]
            for k in points:
                for i in points:
                    for j in points:
                        dist[i][j] = min(dist[i][j],dist[i][k]+dist[k][j])
            return [d if d<float('inf') else -1 for d in dist[0]] if n else []
        if name == 'release':
            def earliest(j):
                return max((earliest(i)+1 for i in range(j) if rows[i][j]),default=0)
            return list(map(earliest,points))
        if name == 'squares':
            return [max((w for w in range(1,i+2) for j in range(side-w+1)
                         if all(all(row[j:j+w]) for row in rows[i-w+1:i+1])),default=0)
                    for i in points]
        if name == 'islands':
            land = {divmod(i,side) for i in ids if a[i]}
            def flood(i,j):
                if (i,j) not in land:
                    return 0
                land.remove((i,j))
                return 1+flood(i+1,j)+flood(i-1,j)+flood(i,j+1)+flood(i,j-1)
            return [flood(i,j) for i,j in sorted(land) if (i,j) in land]
        if name == 'gridpath':
            def fare(i,j):
                if not i and not j:
                    return rows[0][0]
                return rows[i][j]+min(fare(x,y) for x,y in [(i-1,j),(i,j-1)] if min(x,y)>=0)
            return [fare(side-1,j) for j in points]
        order = []
        while rows:
            order.extend(rows[0])
            rows = list(zip(*rows[1:]))[::-1]
        return order
    if name == 'letters':
        return ['abcdefghijklmnopqrstuvwxyz'.index(c)+1 for c in a]
    if name == 'mirrors':
        return [max(len(b) for j in range(min(i+1,n-i))
                    if (b:=a[i-j:i+j+1]) == b[::-1]) for i in ids]
    if name == 'borders':
        return [max(j for j in range(i+1) if a[:i+1].endswith(a[:j])) for i in ids]
    if name == 'brackets':
        return [a[:i+1].count('(')*2-i-1 for i in ids]
    if name == 'gaps':
        ordered = sorted(a)
        return reference('changes',ordered)
    if name == 'factors':
        primes = [p for p in range(2,101) if all(p%d for d in range(2,p))]
        return [sum(x%p==0 for p in primes) for x in a]
    raise KeyError(name)
