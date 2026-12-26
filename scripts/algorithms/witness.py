"""Independent small-case checks. The witness is shown for the first example only."""
from functools import cache, reduce
from itertools import accumulate, combinations, groupby, pairwise, product
from math import gcd
from operator import xor


def check(q, a, k=1):
    n = len(a)
    ids = range(n)
    h = list(map(abs, a))
    pairs = list(combinations(ids, 2))
    intervals = [a[i:j] for i, j in combinations(range(n + 1), 2)]
    totals = list(accumulate(a, initial=0))

    def count(hits, zh, en):
        values = list(hits)
        return answer(len(values), zh, en, values[:5], len(values) > 5)

    def answer(result, zh, en, value, more=False):
        label = str(value) + (' …' if more else '')
        return result, [zh + ' ' + label, en + ' ' + label]

    def best(options, op=max, default=0):
        value, witness = op(options, key=lambda item: item[0], default=(default, []))
        return answer(value, '可取', 'One choice is', witness)

    if q == 'drift':
        return answer(max(map(abs, totals)), '依次到达', 'Positions visited', totals)
    if q == 'pivots':
        return count((i for i in ids if sum(a[:i]) == sum(a[i+1:])), '支点下标', 'Pivot indices')
    if q == 'climb':
        return best((len(b), b) for b in intervals if all(x < y for x, y in pairwise(b)))
    if q in ('zigzag', 'lis', 'mountain'):
        def valid(b):
            signs = [int(y > x) - int(y < x) for x, y in pairwise(b)]
            if q == 'zigzag':
                return 0 not in signs and all(x != y for x, y in pairwise(signs))
            if q == 'lis':
                return all(x == 1 for x in signs)
            return 1 in signs and -1 in signs and 0 not in signs and signs == sorted(signs, reverse=True)
        for size in reversed(range(n+1)):
            for b in combinations(a, size):
                if valid(b):
                    return answer(size, '保留子序列', 'Keep the subsequence', list(b))
        return answer(0, '无可选峰顶', 'No valid peak', '∅')
    if q == 'shelves':
        b = [x for x, _ in groupby(a)]
        return count((b[i] for i in range(1,len(b)-1) if b[i-1] < b[i] > b[i+1]), '峰顶高度', 'Peak heights')
    if q == 'distinct':
        return count(sorted(set(a)), '不同编号', 'Distinct IDs')
    if q == 'lonely':
        single = [i for i in ids if a.count(a[i]) == 1]
        return answer(single[0] if single else -1, '只出现一次的项所在下标', 'Indices of unique entries', single)
    if q == 'exactgap':
        return count(((i,j) for i,j in pairs if abs(a[i]-a[j]) == k), '满足距离的下标对', 'Matching index pairs')
    if q == 'repeatspan':
        return best((j-i,[i,j]) for i,j in pairs if a[i]==a[j])
    if q == 'cooldown':
        sent = []
        for i in ids:
            if all(a[i] != a[j] or i-j >= k for j in sent):
                sent.append(i)
        return count(sent, '实际发送下标', 'Sent at indices')
    if q == 'nearpairs':
        return count(((i,j) for i,j in pairs if a[i]==a[j] and j-i <= k), '相同值所在下标对', 'Matching index pairs')
    if q == 'zerosum':
        return best((len(b), b) for b in intervals if sum(b)==0)
    if q in ('divisible','parity','atmost','bounded','harmonic','xorzero'):
        def match(b):
            if q == 'divisible':
                return sum(b) % k == 0
            if q == 'parity':
                return sum(x % 2 for x in b)*2 == len(b)
            if q == 'atmost':
                return len(set(b)) <= k
            if q == 'bounded':
                return max(b) == k
            if q == 'harmonic':
                return len(b) >= 3 and len({y-x for x,y in pairwise(b)}) == 1
            return reduce(xor, map(abs,b)) == 0
        ends = [sum(match(a[i:j+1]) for i in range(j+1)) for j in ids]
        return answer(sum(ends),'按右端点统计的区间个数','Counts by right endpoint',ends)
    if q in ('sumall','minsum'):
        statistic = min if q == 'minsum' else sum
        by_size = [sum(statistic(b) for b in intervals if len(b)==s) for s in range(1,n+1)]
        return answer(sum(by_size), '从短到长按长度汇总', 'Subtotals by increasing length', by_size)
    if q == 'cuts':
        return count(((i,j) for i,j in combinations(range(1,n),2)
                      if sum(a[:i])==sum(a[i:j])==sum(a[j:])), '后两段的起始下标', 'Starts of the second and third parts')
    if q == 'radius':
        sums = [sum(a[max(0,i-k):i+k+1]) for i in ids]
        return answer(max(map(abs,sums),default=0), '各中心的区间和', 'Sums by center', sums)
    if q == 'center':
        return best(((sum(abs(y-x) for y in a),x) for x in a), min)
    if q == 'spread':
        s = [sum(abs(a[j]-a[i]) for j in range(i+1,n)) for i in ids]
        return answer(sum(s), '各项与其右侧的差距之和', 'Total gaps to later entries',s)
    if q == 'nearest':
        return best(((abs(a[i]+a[j]-k),[a[i],a[j]]) for i,j in pairs), min,-1)
    if q == 'clusters':
        b = sorted(a)
        @cache
        def groups(i):
            if i == n:
                return []
            return min(([b[i:j]] + groups(j) for j in range(i+1,n+1) if b[j-1]-b[i]<=k),key=len)
        parts = groups(0)
        return answer(len(parts),'分组方案','Groups',parts)
    if q == 'triangles':
        return count((t for t in combinations(ids,3) if sum(a[i] for i in t) > 2*max(a[i] for i in t)),
                     '可选下标', 'Valid index triples')
    if q == 'ranked':
        b = sorted(set(a),reverse=True)
        return answer(b[k-1] if len(b)>=k else 0, '去重后的降序排列','Distinct entries in descending order',b)
    if q in ('variety','runningmax'):
        v = [len(set(b)) if q == 'variety' else max(b) for b in intervals if len(b)==k]
        return answer(sum(v),'逐窗结果','Per-window results',v)
    if q == 'light':
        return best((len(b),b) for b in intervals if sum(map(abs,b)) <= k)
    if q == 'cover':
        return best(((len(b),b) for b in intervals if len(set(b))>=k),min)
    if q == 'twins':
        return best((sum(a[i:i+k])+sum(a[j:j+k]),[a[i:i+k],a[j:j+k]]) for i,j in pairs if j-i>=k and j+k<=n)
    if q == 'rectangle':
        return best((len(b)*min(map(abs,b)),list(map(abs,b))) for b in intervals)
    if q == 'cancel':
        b = a[:]
        while any(x==y for x,y in pairwise(b)):
            i = next(i for i in range(len(b)-1) if b[i]==b[i+1])
            del b[i:i+2]
        return answer(len(b),'最终保留','Survivors',b)
    if q == 'water':
        water = [min(max(h[:i+1]),max(h[i:]))-h[i] for i in ids]
        return answer(sum(water), '各列水深', 'Depths', water)
    if q == 'spacing':
        return best((min(y-x for x,y in pairwise(b)),list(b)) for b in combinations(sorted(a),k) if k>=2)
    if q == 'speed':
        for cap in range(1,max(h+[1])+1):
            splits = [max(0,(x+cap-1)//cap-1) for x in h]
            if sum(splits)<=k:
                return answer(cap,'在最小上限下每包切分次数','Splits per package at this limit',splits)
    if q == 'kthgap':
        d = sorted(abs(x-y) for x,y in combinations(a,2))
        return answer(d[k-1] if len(d)>=k else -1,'距离从小到大排列','Sorted gaps',d[:max(6,k)],len(d)>max(6,k))
    if q == 'quorum':
        s = sorted(a,reverse=True)
        v = sum(x>i for i,x in enumerate(s))
        return answer(v, '降序排列后达标的前几项', 'Qualifying top entries',s[:v])
    if q == 'palindrome':
        for size in reversed(range(n+1)):
            for b in combinations(a,size):
                if b == b[::-1]:
                    return answer(n-size, '可保留的回文', 'A longest palindrome to keep',list(b))
    if q == 'take':
        @cache
        def play(i,j):
            if i==j:
                return 0,[]
            l, left = play(i+1,j)
            r, right = play(i,j-1)
            return max((a[i]-l,[a[i]]+left),(a[j-1]-r,[a[j-1]]+right))
        total, moves = play(0,n)
        return answer(total, '双方依次拿取', 'Optimal moves in order',moves)
    if q in ('jumps','leap'):
        @cache
        def path(i):
            if i>=n-1:
                return 0,[i]
            width = k if q=='jumps' else h[i]
            return min(((path(j)[0] + (1 if q=='leap' else abs(a[j]-a[i])),[i]+path(j)[1])
                        for j in range(i+1,min(n,i+width+1))),default=(10**7,[]))
        cost, route = path(0)
        return answer(cost if cost<10**7 else -1,'经过的下标','Visited indices',route if cost<10**7 else [])
    if q == 'pack':
        return best((sum(b),list(b)) for size in range(n+1) for b in combinations(h,size) if sum(b)<=k)
    if q == 'color':
        def signed():
            for signs in product([1,-1],repeat=n):
                b = [x*y for x,y in zip(signs,a)]
                yield signs.count(-1)*k + sum(abs(x-y) for x,y in pairwise(b)),b
        return best(signed(),min)
    if q == 'deleteone':
        return best((sum(b)-min(0,min(b)) if len(b)>1 else b[0],
                     b if len(b)==1 or min(b)>=0 else b[:b.index(min(b))]+b[b.index(min(b))+1:]) for b in intervals)
    if q == 'splitcost':
        def partitions():
            for mask in product([False,True],repeat=max(n-1,0)):
                cuts = [0]+[i+1 for i,x in enumerate(mask) if x]+[n]
                pieces = [a[i:j] for i,j in pairwise(cuts) if i!=j]
                yield sum(k+max(b)-min(b) for b in pieces),pieces
        return best(partitions(),min)
    if q == 'repaint':
        stars = [1]*n
        for i in sorted(ids,key=lambda i:a[i]):
            stars[i] += max((stars[j] for j in (i-1,i+1) if j in ids and a[i]>a[j]),default=0)
        return answer(sum(stars), '逐项分配星数','Stars per position',stars)
    if q == 'fromstart':
        return answer(-min(totals), '从零开始的余额变化', 'Balances starting from zero',totals)
    if q == 'patches':
        @cache
        def cover(pos):
            if not pos:
                return []
            return min(([start]+cover(tuple(x for x in pos if x>=start+k))
                        for start in range(max(0,pos[0]-k+1),pos[0]+1)),key=len)
        starts = cover(tuple(i for i in ids if a[i]))
        return answer(len(starts),'胶带起始下标','Tape starts',starts)
    if q == 'routes':
        balances = [min(accumulate(a[i:]+a[:i])) for i in ids]
        start = next((i for i in ids if balances[i]>=0),-1)
        return answer(start,'从各下标出发途中的最低余额','Minimum balance after moving from each start',balances)
    if q in ('bitcost','xorall'):
        if q == 'bitcost':
            flips = [(x^y).bit_count() for x,y in pairwise([0]+h)]
            return answer(sum(flips),'每步改变的位数','Bits flipped per step',flips)
        gaps = [sum((h[i]^y).bit_count() for y in h[i+1:]) for i in ids]
        return answer(sum(gaps),'每项与右侧各项的位差总数','Bit differences to all later entries',gaps)
    if q == 'divisor':
        return answer(gcd(*h),'逐项合并的公约数','Running common divisors',list(accumulate(h,gcd)))
    if q == 'crossings':
        groups = [sum(x<k for x in a),a.count(k),sum(x>k for x in a)]
        return answer(sum(x<k and y==k and z>k for x,y,z in combinations(sorted(a),3)),
                      '低、等、高三组人数','Counts below, at and above k',groups)
    if q == 'seam':
        return count((i for i in range(1,n) if max(a[:i])<=min(a[i:])), '合法右段起始下标','Valid starts of the right segment')
    if q == 'stacks':
        return count(((i,j,l) for i,j,l in combinations(ids,3) if a[i]<0 and a[j]>0 and a[l]>0),
                     '符合条件的下标三元组','Matching index triples')
    raise KeyError(q)
