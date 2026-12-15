---
title: "选出一组数的最大值（NumberUtils.max）"
description: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.max(5) 得到 5，NumberUtils.max(5.1f) 得到 5.1。把这两行塞进测试，给未来的自己省一次挠头。"
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`NumberUtils.max(5)` 得到 `5`，而 `NumberUtils.max(5.1f)` 得到 `5.1`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 NumberUtils.max
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.max(5));
        show(NumberUtils.max(5.1f));
        show(NumberUtils.max(6, 9));
        show(NumberUtils.max(6));
    }
}
```

## 逐行核对返回值

```text
[5]
[5.1]
[9]
[6]
```

最后一行是本站追加的对照。原调用 `NumberUtils.max(5)` 改为 `NumberUtils.max(6)` 后，返回 `6`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [读取单字节整数（NumberUtils.toByte）](/zh/blog/java-api-numberutils-tobyte/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

只拿到结果 `9`，我分不出调用方传的是 `NumberUtils.max(6, 9)` 里的参数，还是 `NumberUtils.max(0, 9)` 里的参数。如果要追查输入在哪一步丢了差异，我会在调用 `NumberUtils.max` 前就把这两个样例分开。

## 思考

把 `NumberUtils.max` 用在自己的数据里，哪一种输入必须与 `5` 对应的情况分开处理？
