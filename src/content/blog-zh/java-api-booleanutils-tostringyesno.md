---
title: "导出 yes/no 文本（BooleanUtils.toStringYesNo）"
description: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toStringYesNo(true) 得到 yes，BooleanUtils.toStringYesNo(false) 得到 no。"
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toStringYesNo(true)` 得到 `yes`，而 `BooleanUtils.toStringYesNo(false)` 得到 `no`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toStringYesNo
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.toStringYesNo(true));
        show(BooleanUtils.toStringYesNo(false));
        show(BooleanUtils.toStringYesNo(null));
    }
}
```

## 逐行核对返回值

```text
[yes]
[no]
[null]
```

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [保留空状态的整数映射（BooleanUtils.toIntegerObject）](/zh/blog/java-api-booleanutils-tointegerobject/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我会为 `BooleanUtils.toStringYesNo(true)` 和 `BooleanUtils.toStringYesNo(null)` 分别保留断言。前者返回 `"yes"`，后者返回 `null`。如果在记录结果时就把空引用换成默认值，排查时还得重跑一遍才能知道 `BooleanUtils.toStringYesNo` 究竟返回了什么。

## 思考

把 `BooleanUtils.toStringYesNo` 用在自己的数据里，哪一种输入必须与 `yes` 对应的情况分开处理？
