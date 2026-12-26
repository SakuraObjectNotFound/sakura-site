"""Integer result routines. The same function also runs against prepared series."""


def drift(values):
    total = 0
    best = 0
    for x in values:
        total += x
        best = max(best, abs(total))
    return best


def pivots(values):
    total = 0
    for x in values:
        total += x
    left = 0
    count = 0
    for x in values:
        if left == total - left - x:
            count += 1
        left += x
    return count


def climb(values):
    best = 0
    length = 0
    for i in range(len(values)):
        if i > 0 and values[i] > values[i - 1]:
            length += 1
        else:
            length = 1
        best = max(best, length)
    return best


def zigzag(values):
    if len(values) == 0:
        return 0
    last = 0
    size = 1
    for i in range(1, len(values)):
        difference = values[i] - values[i - 1]
        if difference > 0 and last <= 0:
            size += 1
            last = 1
        if difference < 0 and last >= 0:
            size += 1
            last = -1
    return size


def shelves(values):
    peaks = 0
    i = 0
    while i < len(values):
        end = i + 1
        while end < len(values) and values[end] == values[i]:
            end += 1
        if i > 0 and end < len(values) and values[i - 1] < values[i] and values[end] < values[i]:
            peaks += 1
        i = end
    return peaks


def distinct(values):
    seen = {}
    result = 0
    for x in values:
        if seen.get(x, 0) == 0:
            result += 1
            seen[x] = 1
    return result


def lonely(values):
    freq = {}
    for x in values:
        freq[x] = freq.get(x, 0) + 1
    for i in range(len(values)):
        if freq.get(values[i], 0) == 1:
            return i
    return -1


def exactgap(values, k):
    freq = {}
    pairs = 0
    for x in values:
        pairs += freq.get(x - k, 0) + freq.get(x + k, 0)
        freq[x] = freq.get(x, 0) + 1
    return pairs


def repeatspan(values):
    first = {}
    longest = 0
    for i in range(len(values)):
        x = values[i]
        pos = first.get(x, -1)
        if pos < 0:
            first[x] = i
        else:
            longest = max(longest, i - pos)
    return longest


def cooldown(values, k):
    last = {}
    kept = 0
    for i in range(len(values)):
        x = values[i]
        if i - last.get(x, -k) >= k:
            kept += 1
            last[x] = i
    return kept


def nearpairs(values, k):
    freq = {}
    pairs = 0
    for i in range(len(values)):
        if i > k:
            old = values[i - k - 1]
            freq[old] = freq.get(old, 0) - 1
        x = values[i]
        pairs += freq.get(x, 0)
        freq[x] = freq.get(x, 0) + 1
    return pairs


def zerosum(values):
    first = {}
    first[0] = 0
    total = 0
    best = 0
    for i in range(len(values)):
        total += values[i]
        j = first.get(total, -1)
        if j == -1:
            first[total] = i + 1
        else:
            best = max(best, i + 1 - j)
    return best


def divisible(values, k):
    counts = [0] * k
    counts[0] = 1
    result = 0
    mod = 0
    for x in values:
        mod = ((mod + x) % k + k) % k
        result += counts[mod]
        counts[mod] += 1
    return result


def parity(values):
    balance = 0
    freq = {}
    freq[0] = 1
    count = 0
    for x in values:
        if abs(x) % 2 == 0:
            balance += 1
        else:
            balance -= 1
        count += freq.get(balance, 0)
        freq[balance] = freq.get(balance, 0) + 1
    return count


def sumall(values):
    total = 0
    for i in range(len(values)):
        total += values[i] * (i + 1) * (len(values) - i)
    return total


def cuts(values):
    total = 0
    for x in values:
        total += x
    prefix = 0
    starts = 0
    answer = 0
    for i in range(len(values) - 1):
        prefix += values[i]
        if prefix * 3 == total * 2:
            answer += starts
        if prefix * 3 == total:
            starts += 1
    return answer


def radius(values, k):
    prefix = [0] * (len(values) + 1)
    for i in range(len(values)):
        prefix[i + 1] = prefix[i] + values[i]
    best = 0
    for i in range(len(values)):
        left = max(0, i - k)
        right = min(len(values), i + k + 1)
        best = max(best, abs(prefix[right] - prefix[left]))
    return best


def center(values):
    if len(values) == 0:
        return 0
    items = sorted(values)
    median = items[len(items) // 2]
    cost = 0
    for x in items:
        cost += abs(x - median)
    return cost


def spread(values):
    items = sorted(values)
    total = 0
    for i in range(len(items)):
        total += items[i] * (2 * i + 1 - len(items))
    return total


def nearest(values, k):
    if len(values) < 2:
        return -1
    items = sorted(values)
    left = 0
    right = len(items) - 1
    best = abs(items[left] + items[right] - k)
    while left < right:
        total = items[left] + items[right]
        best = min(best, abs(total - k))
        if total < k:
            left += 1
        else:
            right -= 1
    return best


def clusters(values, k):
    items = sorted(values)
    groups = 0
    start = 0
    for x in items:
        if groups == 0 or x - start > k:
            groups += 1
            start = x
    return groups


def triangles(values):
    items = sorted(values)
    result = 0
    for end in range(2, len(items)):
        left = 0
        right = end - 1
        while left < right:
            if items[left] + items[right] > items[end]:
                result += right - left
                right -= 1
            else:
                left += 1
    return result


def ranked(values, k):
    items = sorted(values)
    rank = 0
    for i in range(len(items) - 1, -1, -1):
        if i == len(items) - 1 or items[i] != items[i + 1]:
            rank += 1
            if rank == k:
                return items[i]
    return 0


def variety(values, k):
    freq = {}
    kinds = 0
    total = 0
    for i in range(len(values)):
        x = values[i]
        if freq.get(x, 0) == 0:
            kinds += 1
        freq[x] = freq.get(x, 0) + 1
        if i >= k:
            old = values[i - k]
            freq[old] = freq.get(old, 0) - 1
            if freq.get(old, 0) == 0:
                kinds -= 1
        if i + 1 >= k:
            total += kinds
    return total


def atmost(values, k):
    freq = {}
    kinds = 0
    count = 0
    left = 0
    for i in range(len(values)):
        x = values[i]
        if freq.get(x, 0) == 0:
            kinds += 1
        freq[x] = freq.get(x, 0) + 1
        while kinds > k:
            old = values[left]
            freq[old] = freq.get(old, 0) - 1
            if freq.get(old, 0) == 0:
                kinds -= 1
            left += 1
        count += i - left + 1
    return count


def light(values, k):
    left = 0
    used = 0
    best = 0
    for i in range(len(values)):
        used += abs(values[i])
        while used > k:
            used -= abs(values[left])
            left += 1
        best = max(best, i - left + 1)
    return best


def cover(values, k):
    freq = {}
    kinds = 0
    left = 0
    best = len(values) + 1
    for i in range(len(values)):
        x = values[i]
        if freq.get(x, 0) == 0:
            kinds += 1
        freq[x] = freq.get(x, 0) + 1
        while kinds >= k:
            best = min(best, i - left + 1)
            old = values[left]
            freq[old] = freq.get(old, 0) - 1
            if freq.get(old, 0) == 0:
                kinds -= 1
            left += 1
    return best if best <= len(values) else 0


def twins(values, k):
    if len(values) < k * 2:
        return 0
    prefix = [0] * (len(values) + 1)
    for i in range(len(values)):
        prefix[i + 1] = prefix[i] + values[i]
    earlier = prefix[k]
    best = prefix[2 * k]
    for i in range(k, len(values) - k + 1):
        earlier = max(earlier, prefix[i] - prefix[i - k])
        best = max(best, earlier + prefix[i + k] - prefix[i])
    return best


def runningmax(values, k):
    queue = [0] * len(values)
    front = 0
    end = 0
    total = 0
    for i in range(len(values)):
        if front < end and queue[front] <= i - k:
            front += 1
        while front < end and values[queue[end - 1]] <= values[i]:
            end -= 1
        queue[end] = i
        end += 1
        if i + 1 >= k:
            total += values[queue[front]]
    return total


def rectangle(values):
    stack = [0] * len(values)
    top = 0
    best = 0
    for i in range(len(values) + 1):
        height = 0 if i == len(values) else abs(values[i])
        while top > 0 and abs(values[stack[top - 1]]) > height:
            top -= 1
            left = stack[top - 1] + 1 if top > 0 else 0
            best = max(best, abs(values[stack[top]]) * (i - left))
        if i < len(values):
            stack[top] = i
            top += 1
    return best


def cancel(values):
    stack = [0] * len(values)
    size = 0
    for x in values:
        if size > 0 and stack[size - 1] == x:
            size -= 1
        else:
            stack[size] = x
            size += 1
    return size


def minsum(values):
    stack = [0] * len(values)
    top = 0
    result = 0
    for i in range(len(values) + 1):
        while top > 0 and (i == len(values) or values[stack[top - 1]] >= values[i]):
            top -= 1
            mid = stack[top]
            left = stack[top - 1] if top > 0 else -1
            result += values[mid] * (mid - left) * (i - mid)
        if i < len(values):
            stack[top] = i
            top += 1
    return result


def water(values):
    left = 0
    right = len(values) - 1
    low = 0
    high = 0
    total = 0
    while left <= right:
        if abs(values[left]) <= abs(values[right]):
            low = max(low, abs(values[left]))
            total += low - abs(values[left])
            left += 1
        else:
            high = max(high, abs(values[right]))
            total += high - abs(values[right])
            right -= 1
    return total


def spacing(values, k):
    if k < 2 or k > len(values):
        return 0
    items = sorted(values)
    lo = 0
    hi = items[len(items) - 1] - items[0]
    while lo < hi:
        gap = (lo + hi + 1) // 2
        last = items[0]
        placed = 1
        for i in range(1, len(items)):
            if items[i] - last >= gap:
                placed += 1
                last = items[i]
        if placed >= k:
            lo = gap
        else:
            hi = gap - 1
    return lo


def speed(values, k):
    lo = 1
    hi = 1
    for x in values:
        hi = max(hi, abs(x))
    while lo < hi:
        cap = (lo + hi) // 2
        cuts = 0
        for x in values:
            if x != 0:
                cuts += (abs(x) - 1) // cap
        if cuts <= k:
            hi = cap
        else:
            lo = cap + 1
    return lo


def kthgap(values, k):
    n = len(values)
    if n * (n - 1) < 2 * k:
        return -1
    items = sorted(values)
    lo = 0
    hi = items[n - 1] - items[0]
    while lo < hi:
        mid = (lo + hi) // 2
        left = 0
        count = 0
        for i in range(n):
            while items[i] - items[left] > mid:
                left += 1
            count += i - left
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def quorum(values):
    lo = 0
    hi = len(values)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        votes = 0
        for x in values:
            if x >= mid:
                votes += 1
        if votes >= mid:
            lo = mid
        else:
            hi = mid - 1
    return lo


def lis(values):
    tails = [0] * len(values)
    size = 0
    for x in values:
        lo = 0
        hi = size
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < x:
                lo = mid + 1
            else:
                hi = mid
        tails[lo] = x
        size = max(size, lo + 1)
    return size


def mountain(values):
    n = len(values)
    up = [1] * n
    down = [1] * n
    for i in range(n):
        for j in range(i):
            if values[j] < values[i]:
                up[i] = max(up[i], up[j] + 1)
    best = 0
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            if values[j] < values[i]:
                down[i] = max(down[i], down[j] + 1)
        if up[i] > 1 and down[i] > 1:
            best = max(best, up[i] + down[i] - 1)
    return best


def palindrome(values):
    n = len(values)
    if n == 0:
        return 0
    dp = [0] * n
    for i in range(n - 2, -1, -1):
        inner = 0
        for j in range(i + 1, n):
            old = dp[j]
            if values[i] == values[j]:
                dp[j] = inner
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1])
            inner = old
    return dp[n - 1]


def take(values):
    if len(values) == 0:
        return 0
    dp = [0] * len(values)
    for i in range(len(values) - 1, -1, -1):
        dp[i] = values[i]
        for j in range(i + 1, len(values)):
            dp[j] = max(values[i] - dp[j], values[j] - dp[j - 1])
    return dp[len(values) - 1]


def jumps(values, k):
    n = len(values)
    if n == 0:
        return 0
    cost = [0] * n
    for i in range(1, n):
        cost[i] = cost[i - 1] + abs(values[i] - values[i - 1])
        for j in range(max(0, i - k), i - 1):
            cost[i] = min(cost[i], cost[j] + abs(values[i] - values[j]))
    return cost[n - 1]


def pack(values, k):
    best = [0] * (k + 1)
    for x in values:
        weight = abs(x)
        for cap in range(k, weight - 1, -1):
            best[cap] = max(best[cap], best[cap - weight] + weight)
    return best[k]


def color(values, k):
    if len(values) == 0:
        return 0
    keep = 0
    flip = k
    for i in range(1, len(values)):
        gap = abs(values[i] - values[i - 1])
        change = abs(values[i] + values[i - 1])
        same = min(keep + gap, flip + change)
        opposite = k + min(keep + change, flip + gap)
        keep = same
        flip = opposite
    return min(keep, flip)


def deleteone(values):
    if len(values) == 0:
        return 0
    intact = values[0]
    edited = values[0]
    best = values[0]
    for i in range(1, len(values)):
        x = values[i]
        edited = max(intact, max(x, edited + x))
        intact = max(x, intact + x)
        best = max(best, edited)
    return best


def splitcost(values, k):
    n = len(values)
    dp = [0] * (n + 1)
    for end in range(1, n + 1):
        lo = values[end - 1]
        hi = lo
        dp[end] = dp[end - 1] + k
        for i in range(end - 1, -1, -1):
            lo = min(lo, values[i])
            hi = max(hi, values[i])
            dp[end] = min(dp[end], dp[i] + k + hi - lo)
    return dp[n]


def repaint(values):
    n = len(values)
    if n == 0:
        return 0
    left = [0] * n
    for i in range(1, n):
        if values[i] > values[i - 1]:
            left[i] = left[i - 1] + 1
    right = 0
    count = 0
    for i in range(n - 1, -1, -1):
        if i + 1 < n and values[i] > values[i + 1]:
            right += 1
        else:
            right = 0
        count += max(left[i], right) + 1
    return count


def fromstart(values):
    total = 0
    needed = 0
    for x in values:
        total += x
        needed = max(needed, -total)
    return needed


def leap(values):
    end = 0
    far = 0
    steps = 0
    for i in range(len(values) - 1):
        far = max(far, i + abs(values[i]))
        if i == end:
            if far == i:
                return -1
            end = far
            steps += 1
    return steps


def patches(values, k):
    covered = -1
    count = 0
    for i in range(len(values)):
        if i > covered and values[i] != 0:
            covered = i + k - 1
            count += 1
    return count


def routes(values):
    total = 0
    start = 0
    level = 0
    for i in range(len(values)):
        total += values[i]
        level += values[i]
        if level < 0:
            start = i + 1
            level = 0
    return start if total >= 0 and len(values) > 0 else -1


def bitcost(values):
    previous = 0
    count = 0
    for x in values:
        diff = previous ^ abs(x)
        while diff > 0:
            diff = diff & (diff - 1)
            count += 1
        previous = abs(x)
    return count


def xorzero(values):
    counts = {}
    counts[0] = 1
    mask = 0
    result = 0
    for x in values:
        mask ^= abs(x)
        result += counts.get(mask, 0)
        counts[mask] = counts.get(mask, 0) + 1
    return result


def xorall(values):
    ones = [0] * 16
    for x in values:
        for bit in range(16):
            ones[bit] += (abs(x) >> bit) & 1
    result = 0
    for count in ones:
        result += count * (len(values) - count)
    return result


def divisor(values):
    result = 0
    for x in values:
        other = abs(x)
        while other > 0:
            rem = result % other
            result = other
            other = rem
    return result


def harmonic(values):
    count = 0
    run = 0
    for i in range(2, len(values)):
        if values[i] - values[i - 1] == values[i - 1] - values[i - 2]:
            run += 1
        else:
            run = 0
        count += run
    return count


def crossings(values, k):
    lower = 0
    higher = 0
    for x in values:
        if x < k:
            lower += 1
        if x > k:
            higher += 1
    count = 0
    for x in values:
        if x == k:
            count += lower * higher
    return count


def seam(values):
    n = len(values)
    if n < 2:
        return 0
    right = [0] * n
    right[n - 1] = values[n - 1]
    for i in range(n - 2, -1, -1):
        right[i] = min(values[i], right[i + 1])
    high = values[0]
    count = 0
    for i in range(1, n):
        if high <= right[i]:
            count += 1
        high = max(high, values[i])
    return count


def bounded(values, k):
    latest = -1
    bad = -1
    total = 0
    for i in range(len(values)):
        if values[i] > k:
            bad = i
        if values[i] == k:
            latest = i
        total += max(0, latest - bad)
    return total


def stacks(values):
    current = 0
    lower = 0
    total = 0
    for x in values:
        if x < 0:
            lower += 1
        if x > 0:
            total += current
            current += lower
    return total
