---
title: "将值转为文本（BooleanUtils.toString）"
description: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toString(true, \"Y\", \"N\") 得到 Y，BooleanUtils.toString(false, \"Y\", \"N\") 得到 N。"
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`BooleanUtils.toString(true, "Y", "N")` 得到 `Y`，而 `BooleanUtils.toString(false, "Y", "N")` 得到 `N`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 BooleanUtils.toString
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
        show(BooleanUtils.toString(true, "Y", "N"));
        show(BooleanUtils.toString(false, "Y", "N"));
        show(BooleanUtils.toString(null, "Y", "N", "U"));
        show(BooleanUtils.toString(true, "Yx", "N"));
    }
}
```

## 逐行核对返回值

```text
[Y]
[N]
[U]
[Yx]
```

最后一行是本站追加的对照。原调用 `BooleanUtils.toString(true, "Y", "N")` 改为 `BooleanUtils.toString(true, "Yx", "N")` 后，返回 `Yx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [组合布尔位的异或结果（BooleanUtils.xor）](/zh/blog/java-api-booleanutils-xor/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

`BooleanUtils.toString(true, "Y", "N")` 返回 `"Y"`，长度为 1。再看 `BooleanUtils.toString(true, "", "N")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `BooleanUtils.toString` 用在自己的数据里，哪一种输入必须与 `Y` 对应的情况分开处理？
