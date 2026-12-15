---
title: "建立取值范围（Range.of）"
description: "这道题允许开卷，答案就在调用旁边。用 Apache Commons Lang 3.17.0 试一次，Range.of(-20, -10).toString() 得到 [-20..-10]，Range.of(-20d, -10d).toString() 得到 [-20.0..-10.0]。"
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`Range.of(-20, -10).toString()` 得到 `[-20..-10]`，而 `Range.of(-20d, -10d).toString()` 得到 `[-20.0..-10.0]`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Range.of
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.Range;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Range.of(-20, -10).toString());
        show(Range.of(-20d, -10d).toString());
    }
}
```

## 逐行核对返回值

```text
[[-20..-10]]
[[-20.0..-10.0]]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · LongRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LongRangeTest.java)
- [2024 · Apache Commons Lang · DoubleRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/DoubleRangeTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

我把 `Range.of(-20, -10).toString()` 的结果 `"[-20..-10]"` 和 `Range.of(-0, -10).toString()` 的结果 `"[-10..0]"` 并排写下。两串文本从第 3 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `Range.of` 用在自己的数据里，哪一种输入必须与 `[-20..-10]` 对应的情况分开处理？
