---
title: "清理跨行正则匹配（RegExUtils.removePattern）"
description: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.removePattern(\"any\", (String) null) 得到 any，RegExUtils.removePattern(\"ABCabc123\", \"[a-z]\") 得到 ABC123。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
---

`RegExUtils.removePattern("any", (String) null)` 得到 `any`，而 `RegExUtils.removePattern("ABCabc123", "[a-z]")` 得到 `ABC123`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 RegExUtils.removePattern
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
        show(RegExUtils.removePattern("any", (String) null));
        show(RegExUtils.removePattern("ABCabc123", "[a-z]"));
        show(RegExUtils.removePattern("", ""));
        show(RegExUtils.removePattern("anyx", (String) null));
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

最后一行是本站追加的对照。原调用 `RegExUtils.removePattern("any", (String) null)` 改为 `RegExUtils.removePattern("anyx", (String) null)` 后，返回 `anyx`。

## 资料与延伸阅读
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只去除第一处正则匹配（RegExUtils.removeFirst）](/zh/blog/java-api-regexutils-removefirst/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`RegExUtils.removePattern("ABCabc123", "[a-z]")` 返回 `"ABC123"`，长度为 6。再看 `RegExUtils.removePattern("", "")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `RegExUtils.removePattern` 用在自己的数据里，哪一种输入必须与 `any` 对应的情况分开处理？
