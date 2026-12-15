---
title: "将值转为文本（ArrayUtils.toString）"
description: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.toString(null) 得到 {}，ArrayUtils.toString(new String[]{\"pink\", \"blue\"}) 得到 {pink,blue}。"
pubDate: 2026-09-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ArrayUtils.toString(null)` 得到 `{}`，而 `ArrayUtils.toString(new String[]{"pink", "blue"})` 得到 `{pink,blue}`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArrayUtils.toString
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
        show(ArrayUtils.toString(null));
        show(ArrayUtils.toString(new String[]{"pink", "blue"}));
        show(ArrayUtils.toString(new String[]{"pink", "blue"}, "<empty>"));
        show(ArrayUtils.toString(new String[]{"pinkx", "blue"}));
    }
}
```

## 逐行核对返回值

```text
[{}]
[{pink,blue}]
[{pink,blue}]
[{pinkx,blue}]
```

最后一行是本站追加的对照。原调用 `ArrayUtils.toString(new String[]{"pink", "blue"})` 改为 `ArrayUtils.toString(new String[]{"pinkx", "blue"})` 后，返回 `{pinkx,blue}`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [把包装类型数组转为基本类型（ArrayUtils.toPrimitive）](/zh/blog/java-api-arrayutils-toprimitive/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

我把 `ArrayUtils.toString(new String[]{"pink", "blue"})` 的结果 `"{pink,blue}"` 和 `ArrayUtils.toString(new String[]{"", "blue"})` 的结果 `"{,blue}"` 并排写下。两串文本从第 2 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `ArrayUtils.toString` 用在自己的数据里，哪一种输入必须与 `{}` 对应的情况分开处理？
