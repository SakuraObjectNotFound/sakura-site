---
title: "只去除第一处正则匹配（RegExUtils.removeFirst）"
description: "用 Apache Commons Lang 3.17.0 试一次，RegExUtils.removeFirst(\"any\", \"\") 得到 any，RegExUtils.removeFirst(\"abc\", \".?\") 得到 bc。长度为零的字符串也有戏份。"
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`RegExUtils.removeFirst("any", "")` 得到 `any`，而 `RegExUtils.removeFirst("abc", ".?")` 得到 `bc`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 RegExUtils.removeFirst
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
        show(RegExUtils.removeFirst("any", ""));
        show(RegExUtils.removeFirst("abc", ".?"));
        show(RegExUtils.removeFirst("ABCabc123", "[a-z]"));
        show(RegExUtils.removeFirst("anyx", ""));
    }
}
```

## 逐行核对返回值

```text
[any]
[bc]
[ABCbc123]
[anyx]
```

最后一行是本站追加的对照。原调用 `RegExUtils.removeFirst("any", "")` 改为 `RegExUtils.removeFirst("anyx", "")` 后，返回 `anyx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 `RegExUtils.removeFirst("any", "")` 的结果 `"any"` 和 `RegExUtils.removeFirst("anyx", "")` 的结果 `"anyx"` 并排写下。两串文本从第 4 个字符起就有区别。核对到这里，就能看出这次输入改动影响了输出的哪一段。

## 思考

把 `RegExUtils.removeFirst` 用在自己的数据里，哪一种输入必须与 `any` 对应的情况分开处理？
