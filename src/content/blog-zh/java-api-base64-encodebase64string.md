---
title: "将字节编码为 Base64 字符串（Base64.encodeBase64String）"
description: "给这位工具类同事做个两分钟面试。用 Apache Commons Codec 1.17.1 试一次，Base64.encodeBase64String(StringUtils.getBytesUtf8(\"f\")) 得到 Zg==，Base64.encodeBase64String(StringUtils.getBytesUtf8(\"fo\")) 得到 Zm8=。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

`Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` 得到 `Zg==`，而 `Base64.encodeBase64String(StringUtils.getBytesUtf8("fo"))` 得到 `Zm8=`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 Base64.encodeBase64String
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
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("f")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("fo")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("foo")));
        show(Base64.encodeBase64String(StringUtils.getBytesUtf8("fx")));
    }
}
```

## 逐行核对返回值

```text
[Zg==]
[Zm8=]
[Zm9v]
[Zng=]
```

最后一行是本站追加的对照。原调用 `Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` 改为 `Base64.encodeBase64String(StringUtils.getBytesUtf8("fx"))` 后，返回 `Zng=`。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [检查 Base64 字符表（Base64.isBase64）](/zh/blog/java-api-base64-isbase64/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`Base64.encodeBase64String(StringUtils.getBytesUtf8("f"))` 返回 `"Zg=="`，长度为 4。再看 `Base64.encodeBase64String(StringUtils.getBytesUtf8(""))`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `Base64.encodeBase64String` 用在自己的数据里，哪一种输入必须与 `Zg==` 对应的情况分开处理？
