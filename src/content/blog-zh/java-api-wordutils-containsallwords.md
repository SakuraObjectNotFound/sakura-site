---
title: "检查多个完整单词（WordUtils.containsAllWords）"
description: "用 Apache Commons Text 1.13.0 试一次，WordUtils.containsAllWords(\"\", \"\") 得到 false，WordUtils.containsAllWords(\"ab x\", \"ab\", \"x\") 得到 true。别把那对空引号当成排版失误。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`WordUtils.containsAllWords("", "")` 得到 `false`，而 `WordUtils.containsAllWords("ab x", "ab", "x")` 得到 `true`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 WordUtils.containsAllWords
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.containsAllWords("", ""));
        show(WordUtils.containsAllWords("ab x", "ab", "x"));
        show(WordUtils.containsAllWords(null, (String) null));
        show(WordUtils.containsAllWords("x", ""));
    }
}
```

## 逐行核对返回值

```text
[false]
[true]
[false]
[false]
```

最后一行是本站追加的对照。原调用 `WordUtils.containsAllWords("", "")` 改为 `WordUtils.containsAllWords("x", "")` 后，返回 `false`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [规范单词的首字母和其余字母（WordUtils.capitalizeFully）](/zh/blog/java-api-wordutils-capitalizefully/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把 `WordUtils.containsAllWords` 放进 `if`，`WordUtils.containsAllWords("ab x", "ab", "x")` 会进入分支，`WordUtils.containsAllWords("a,b", "")` 则会跳过。做回归测试时，我会给两条路径各留一个可观察的结果，以免只测到了条件成立的那一边。

## 思考

把 `WordUtils.containsAllWords` 用在自己的数据里，哪一种输入必须与 `false` 对应的情况分开处理？
