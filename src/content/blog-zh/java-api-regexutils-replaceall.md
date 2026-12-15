---
title: "替换正则的全部匹配（RegExUtils.replaceAll）"
description: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.replaceAll(\"\", \"\", \"zzz\") 得到 zzz，RegExUtils.replaceAll(\"abc\", \"\", \"ZZ\") 得到 ZZaZZbZZcZZ。"
pubDate: 2026-09-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`RegExUtils.replaceAll("", "", "zzz")` 得到 `zzz`，而 `RegExUtils.replaceAll("abc", "", "ZZ")` 得到 `ZZaZZbZZcZZ`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 RegExUtils.replaceAll
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.replaceAll("", "", "zzz"));
        show(RegExUtils.replaceAll("abc", "", "ZZ"));
        show(RegExUtils.replaceAll("any", "", null));
        show(RegExUtils.replaceAll("x", "", "zzz"));
    }
}
```

## 逐行核对返回值

```text
[zzz]
[ZZaZZbZZcZZ]
[any]
[zzzxzzz]
```

最后一行是本站追加的对照。原调用 `RegExUtils.replaceAll("", "", "zzz")` 改为 `RegExUtils.replaceAll("x", "", "zzz")` 后，返回 `zzzxzzz`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [仅替换第一处正则匹配（RegExUtils.replaceFirst）](/zh/blog/java-api-regexutils-replacefirst/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

我把 `RegExUtils.replaceAll("", "", "zzz")` 的结果 `"zzz"` 和 `RegExUtils.replaceAll("x", "", "zzz")` 的结果 `"zzzxzzz"` 并排写下。两串文本从第 4 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `RegExUtils.replaceAll` 用在自己的数据里，哪一种输入必须与 `zzz` 对应的情况分开处理？
