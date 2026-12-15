---
title: "清理跨行正则匹配（StringUtils.removePattern）"
description: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removePattern(\"any\", null) 得到 any，StringUtils.removePattern(\"ABCabc123\", \"[a-z]\") 得到 ABC123。"
pubDate: 2026-08-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`StringUtils.removePattern("any", null)` 得到 `any`，而 `StringUtils.removePattern("ABCabc123", "[a-z]")` 得到 `ABC123`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.removePattern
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
        show(StringUtils.removePattern("any", null));
        show(StringUtils.removePattern("ABCabc123", "[a-z]"));
        show(StringUtils.removePattern("", ""));
        show(StringUtils.removePattern("anyx", null));
    }
}
```

## 逐行核对返回值

```text
[any]
[ABC123]
[]
[anyx]
```

最后一行是本站追加的对照。原调用 `StringUtils.removePattern("any", null)` 改为 `StringUtils.removePattern("anyx", null)` 后，返回 `anyx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [删除文本内部空白（StringUtils.deleteWhitespace）](/zh/blog/java-api-stringutils-deletewhitespace/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`StringUtils.removePattern("any", null)` 返回 `"any"`，长度为 3。再看 `StringUtils.removePattern("", null)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.removePattern` 用在自己的数据里，哪一种输入必须与 `any` 对应的情况分开处理？
