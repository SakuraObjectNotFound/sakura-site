---
title: "替换可跨行的正则匹配（RegExUtils.replacePattern）"
description: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.replacePattern(\"\", \"\", \"zzz\") 得到 zzz，RegExUtils.replacePattern(\"any\", \"\", null) 得到 any。"
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`RegExUtils.replacePattern("", "", "zzz")` 得到 `zzz`，而 `RegExUtils.replacePattern("any", "", null)` 得到 `any`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 RegExUtils.replacePattern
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
        show(RegExUtils.replacePattern("", "", "zzz"));
        show(RegExUtils.replacePattern("any", "", null));
        show(RegExUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(RegExUtils.replacePattern("x", "", "zzz"));
    }
}
```

## 逐行核对返回值

```text
[zzz]
[any]
[ABC___123]
[zzzxzzz]
```

最后一行是本站追加的对照。原调用 `RegExUtils.replacePattern("", "", "zzz")` 改为 `RegExUtils.replacePattern("x", "", "zzz")` 后，返回 `zzzxzzz`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [清理跨行正则匹配（RegExUtils.removePattern）](/zh/blog/java-api-regexutils-removepattern/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

我把 `RegExUtils.replacePattern("", "", "zzz")` 的结果 `"zzz"` 和 `RegExUtils.replacePattern("x", "", "zzz")` 的结果 `"zzzxzzz"` 并排写下。两串文本从第 4 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `RegExUtils.replacePattern` 用在自己的数据里，哪一种输入必须与 `zzz` 对应的情况分开处理？
