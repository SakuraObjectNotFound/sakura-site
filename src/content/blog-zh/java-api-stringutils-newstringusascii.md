---
title: "从 ASCII 字节恢复文本（StringUtils.newStringUsAscii）"
description: "猜完再跑，Java 会给几分？用 Apache Commons Codec 1.17.1 试一次，StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zm9v\")) 得到 foo，StringUtils.newStringUsAscii(Base64.decodeBase64(\"Zg==\")) 得到 f。"
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

`StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` 得到 `foo`，而 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zg=="))` 得到 `f`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringUtils.newStringUsAscii
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Base64;
import org.apache.commons.codec.binary.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zg==")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm8=")));
        show(StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx")));
    }
}
```

## 逐行核对返回值

```text
[foo]
[f]
[fo]
[foo]
```

最后一行是本站追加的对照。原调用 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` 改为 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` 后，返回 `foo`。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只去除第一处正则匹配（StringUtils.removeFirst）](/zh/blog/java-api-stringutils-removefirst/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

`StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` 返回 `"foo"`，长度为 3。再看 `StringUtils.newStringUsAscii(Base64.decodeBase64("x"))`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringUtils.newStringUsAscii` 用在自己的数据里，哪一种输入必须与 `foo` 对应的情况分开处理？
