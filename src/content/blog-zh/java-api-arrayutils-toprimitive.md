---
title: "把包装类型数组转为基本类型（ArrayUtils.toPrimitive）"
description: "用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.toPrimitive(new Byte[]{1}) 得到 [1]，ArrayUtils.toPrimitive(new Short[]{2}) 得到 [2]。写断言前先猜一次，看看库和你有没有默契。"
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`ArrayUtils.toPrimitive(new Byte[]{1})` 得到 `[1]`，而 `ArrayUtils.toPrimitive(new Short[]{2})` 得到 `[2]`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 ArrayUtils.toPrimitive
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
        show(ArrayUtils.toPrimitive(new Byte[]{1}));
        show(ArrayUtils.toPrimitive(new Short[]{2}));
        show(ArrayUtils.toPrimitive(new Float[]{3.14f}));
        show(ArrayUtils.toPrimitive(new Byte[]{2}));
    }
}
```

## 逐行核对返回值

```text
[[1]]
[[2]]
[[3.14]]
[[2]]
```

最后一行是本站追加的对照。原调用 `ArrayUtils.toPrimitive(new Byte[]{1})` 改为 `ArrayUtils.toPrimitive(new Byte[]{2})` 后，返回 `[2]`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [将数组元素转换为文本（ArrayUtils.toStringArray）](/zh/blog/java-api-arrayutils-tostringarray/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`ArrayUtils.toPrimitive(new Byte[]{1})` 和 `ArrayUtils.toPrimitive(new Short[]{1})` 在屏幕上都写作 `[1]`。给 `show` 加一行 `value.getClass().getSimpleName()`，就能看到前者传进来的是 `byte[]`，后者是 `short[]`。只比对日志会漏掉这层区别。

## 思考

把 `ArrayUtils.toPrimitive` 用在自己的数据里，哪一种输入必须与 `[1]` 对应的情况分开处理？
