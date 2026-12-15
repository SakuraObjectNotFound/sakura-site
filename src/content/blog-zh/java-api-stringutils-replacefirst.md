---
title: "仅替换第一处正则匹配（StringUtils.replaceFirst）"
description: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceFirst(\"\", \"\", \"zzz\") 得到 zzz，StringUtils.replaceFirst(\"any\", \"\", null) 得到 any。这组调用有位特殊嘉宾，名字就叫 null。"
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.replaceFirst("", "", "zzz")` 得到 `zzz`，而 `StringUtils.replaceFirst("any", "", null)` 得到 `any`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.replaceFirst
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.replaceFirst("", "", "zzz"));
        show(StringUtils.replaceFirst("any", "", null));
        show(StringUtils.replaceFirst("abc", "", "ZZ"));
        show(StringUtils.replaceFirst("x", "", "zzz"));
    }
}
```

## 逐行核对返回值

```text
[zzz]
[any]
[ZZabc]
[zzzx]
```

最后一行是本站追加的对照。原调用 `StringUtils.replaceFirst("", "", "zzz")` 改为 `StringUtils.replaceFirst("x", "", "zzz")` 后，返回 `zzzx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [忽略大小写删除匹配（StringUtils.removeIgnoreCase）](/zh/blog/java-api-stringutils-removeignorecase/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

我把 `StringUtils.replaceFirst("", "", "zzz")` 的结果 `"zzz"` 和 `StringUtils.replaceFirst("x", "", "zzz")` 的结果 `"zzzx"` 并排写下。两串文本从第 4 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `StringUtils.replaceFirst` 用在自己的数据里，哪一种输入必须与 `zzz` 对应的情况分开处理？
