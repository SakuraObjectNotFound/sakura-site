"""Input transformations used by the applied exercises."""


def ledger(values):
    out = [0] * len(values)
    total = 0
    for i in range(len(values)):
        total += values[i]
        out[i] = total
    return out


def changes(values):
    out = [0] * max(0, len(values) - 1)
    for i in range(1, len(values)):
        out[i - 1] = values[i] - values[i - 1]
    return out


def packets(values):
    out = [0] * len(values)
    count = 0
    for i in range(len(values)):
        if i == 0 or values[i] != values[i - 1]:
            count += 1
        out[count - 1] += 1
    return out[:count]


def records(values):
    out = [0] * len(values)
    count = 0
    for x in values:
        if count == 0 or x > out[count - 1]:
            out[count] = x
            count += 1
    return out[:count]


def revisit(values):
    out = [0] * len(values)
    last = {}
    for i in range(len(values)):
        x = values[i]
        out[i] = i - last.get(x, i)
        last[x] = i
    return out


def votes(values):
    freq = {}
    out = [0] * len(values)
    for i in range(len(values)):
        x = values[i]
        count = freq.get(x, 0) + 1
        freq[x] = count
        out[i] = count
    return out


def undo(values):
    out = [0] * len(values)
    size = 0
    for x in values:
        if x == 0:
            size = max(0, size - 1)
        else:
            out[size] = x
            size += 1
    return out[:size]


def backlog(values):
    out = [0] * len(values)
    waiting = 0
    for i in range(len(values)):
        waiting = max(0, waiting + values[i] - 3)
        out[i] = waiting
    return out


def span(values):
    stack = [0] * len(values)
    out = [0] * len(values)
    top = 0
    for i in range(len(values)):
        while top > 0 and values[stack[top - 1]] <= values[i]:
            top -= 1
        previous = stack[top - 1] if top > 0 else -1
        out[i] = i - previous
        stack[top] = i
        top += 1
    return out


def rebound(values):
    stack = [0] * len(values)
    out = [0] * len(values)
    top = 0
    for i in range(len(values)):
        while top > 0 and values[stack[top - 1]] < values[i]:
            top -= 1
            j = stack[top]
            out[j] = values[i] - values[j]
        stack[top] = i
        top += 1
    return out


def basin(values):
    out = [0] * len(values)
    high = 0
    for i in range(len(values)):
        high = max(high, values[i])
        out[i] = high
    high = 0
    for i in range(len(values) - 1, -1, -1):
        high = max(high, values[i])
        out[i] = min(high, out[i]) - values[i]
    return out


def duels(values):
    n = len(values)
    out = [0] * (n // 2)
    for i in range(n // 2):
        out[i] = values[i] - values[n - 1 - i]
    return out


def depth(values):
    out = [0] * len(values)
    for i in range(1, len(values)):
        out[i] = out[values[i]] + 1
    return out


def mass(values):
    out = [1] * len(values)
    for i in range(len(values) - 1, 0, -1):
        out[values[i]] += out[i]
    return out


def layers(values):
    level = [0] * len(values)
    out = [0] * len(values)
    count = 0
    for i in range(len(values)):
        if i > 0:
            level[i] = level[values[i]] + 1
        out[level[i]] += 1
        count = max(count, level[i] + 1)
    return out[:count]


def walk(values):
    n = len(values)
    seen = [0] * n
    out = [0] * n
    count = 0
    node = 0
    while node >= 0 and node < n and seen[node] == 0:
        seen[node] = 1
        out[count] = node
        count += 1
        node = values[node]
    return out[:count]


def rings(values):
    n = len(values)
    seen = [0] * n
    out = [0] * n
    count = 0
    for i in range(n):
        if seen[i] == 0:
            node = i
            while seen[node] == 0:
                seen[node] = 1
                out[count] += 1
                node = values[node]
            count += 1
    return out[:count]


def network(values):
    n = 0
    while n * n < len(values):
        n += 1
    dist = [-1] * n
    if n == 0:
        return dist
    queue = [0] * n
    front = 0
    end = 1
    dist[0] = 0
    while front < end:
        node = queue[front]
        front += 1
        for v in range(n):
            if values[node * n + v] == 1 and dist[v] == -1:
                dist[v] = dist[node] + 1
                queue[end] = v
                end += 1
    return dist


def release(values):
    n = 0
    while n * n < len(values):
        n += 1
    ready = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if values[i * n + j] == 1:
                ready[j] = max(ready[j], ready[i] + 1)
    return ready


def roads(values):
    n = 0
    while n * n < len(values):
        n += 1
    dist = [-1] * n
    done = [0] * n
    if n == 0:
        return dist
    dist[0] = 0
    for step in range(n):
        best = -1
        for i in range(n):
            if done[i] == 0 and dist[i] >= 0 and (best == -1 or dist[i] < dist[best]):
                best = i
        if best == -1:
            break
        done[best] = 1
        for i in range(n):
            weight = values[best * n + i]
            if weight > 0 and (dist[i] == -1 or dist[i] > dist[best] + weight):
                dist[i] = dist[best] + weight
    return dist


def squares(values):
    side = 0
    while side * side < len(values):
        side += 1
    out = [0] * side
    dp = [0] * (side + 1)
    for i in range(side):
        diag = 0
        for j in range(1, side + 1):
            old = dp[j]
            if values[i * side + j - 1] == 0:
                dp[j] = 0
            else:
                dp[j] = 1 + min(diag, min(dp[j], dp[j - 1]))
            diag = old
            out[i] = max(out[i], dp[j])
    return out


def islands(values):
    n = len(values)
    side = 0
    while side * side < n:
        side += 1
    seen = [0] * n
    out = [0] * n
    queue = [0] * n
    count = 0
    for i in range(n):
        if seen[i] == 1 or values[i] == 0:
            continue
        queue[0] = i
        seen[i] = 1
        front = 0
        end = 1
        while front < end:
            u = queue[front]
            front += 1
            for direction in range(4):
                v = u - side
                if direction == 1:
                    v = u + side
                if direction == 2:
                    v = u - 1 if u % side > 0 else -1
                if direction == 3:
                    v = u + 1 if (u + 1) % side > 0 else -1
                if v >= 0 and v < n and seen[v] == 0 and values[v] == 1:
                    seen[v] = 1
                    queue[end] = v
                    end += 1
        out[count] = end
        count += 1
    return out[:count]


def gridpath(values):
    n = 0
    while n * n < len(values):
        n += 1
    cost = [0] * n
    for i in range(n):
        for j in range(n):
            if j > 0:
                cost[j] = cost[j - 1] if i == 0 else min(cost[j], cost[j - 1])
            cost[j] += values[i * n + j]
    return cost


def spiral(values):
    side = 0
    while side * side < len(values):
        side += 1
    out = [0] * len(values)
    pos = 0
    for low in range((side + 1) // 2):
        high = side - 1 - low
        for j in range(low, high + 1):
            out[pos] = values[low * side + j]
            pos += 1
        for i in range(low + 1, high + 1):
            out[pos] = values[i * side + high]
            pos += 1
        if low < high:
            for j in range(high - 1, low - 1, -1):
                out[pos] = values[high * side + j]
                pos += 1
            for i in range(high - 1, low, -1):
                out[pos] = values[i * side + low]
                pos += 1
    return out


def letters(values):
    out = [0] * len(values)
    for i in range(len(values)):
        out[i] = ord(values[i]) - 96
    return out


def mirrors(values):
    n = len(values)
    out = [0] * n
    for i in range(n):
        radius = 0
        while i - radius >= 0 and i + radius < n and ord(values[i - radius]) == ord(values[i + radius]):
            radius += 1
        out[i] = radius * 2 - 1
    return out


def borders(values):
    prefix = [0] * len(values)
    for i in range(1, len(values)):
        j = prefix[i - 1]
        while j > 0 and ord(values[i]) != ord(values[j]):
            j = prefix[j - 1]
        if ord(values[i]) == ord(values[j]):
            j += 1
        prefix[i] = j
    return prefix


def brackets(values):
    out = [0] * len(values)
    level = 0
    for i in range(len(values)):
        if ord(values[i]) == 40:
            level += 1
        else:
            level -= 1
        out[i] = level
    return out


def gaps(values):
    items = sorted(values)
    out = [0] * max(0, len(items) - 1)
    for i in range(len(out)):
        out[i] = items[i + 1] - items[i]
    return out


def factors(values):
    out = [0] * len(values)
    for i in range(len(values)):
        x = values[i]
        d = 2
        while d * d <= x:
            if x % d == 0:
                out[i] += 1
                while x % d == 0:
                    x = x // d
            d += 1
        if x > 1:
            out[i] += 1
    return out
