---
title: "拼接两个数组（ArrayUtils.addAll）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.addAll(new int[] { 1, 1000 }, null) 得到 [1, 1000]，ArrayUtils.addAll(new long[] { 1L, -1L }, null) 得到 [1, -1]。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ArrayUtils.addAll(new int[] { 1, 1000 }, null)` 得到 `[1, 1000]`，而 `ArrayUtils.addAll(new long[] { 1L, -1L }, null)` 得到 `[1, -1]`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArrayUtils.addAll
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ArrayUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArrayUtils.addAll(new int[] { 1, 1000 }, null));
        show(ArrayUtils.addAll(new long[] { 1L, -1L }, null));
        show(ArrayUtils.addAll(new char[] { 'a', 'b' }, null));
        show(ArrayUtils.addAll(new int[] { 2, 1000 }, null));
    }
}
```

## 逐行核对返回值

```text
[[1, 1000]]
[[1, -1]]
[[a, b]]
[[2, 1000]]
```

最后一行是本站追加的对照。原调用 `ArrayUtils.addAll(new int[] { 1, 1000 }, null)` 改为 `ArrayUtils.addAll(new int[] { 2, 1000 }, null)` 后，返回 `[2, 1000]`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsAddTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsAddTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

把最外层打印用的方括号拿掉，`ArrayUtils.addAll(new int[] { 1, 1000 }, null)` 返回 `[1, 1000]`，`ArrayUtils.addAll(new int[] { 0, 1000 }, null)` 返回 `[0, 1000]`。这两次调用适合用 `assertArrayEquals` 逐项核对，连顺序也一起检查。

## 思考

把 `ArrayUtils.addAll` 用在自己的数据里，哪一种输入必须与 `[1, 1000]` 对应的情况分开处理？
