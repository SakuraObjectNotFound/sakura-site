---
title: "从 ASCII 字节恢复文本（StringUtils.newStringUsAscii）"
description: "用 Apache Commons Codec 1.17.1 的 StringUtils.newStringUsAscii 从 ASCII 字节恢复文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
pubDate: 2026-05-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
---

资料归档日为 2026-05-25，本文首次发布于 2026-12-12。

先观察前两次调用。`StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` 得到 `foo`，而 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zg=="))` 得到 `f`。这对输入可以作为升级库时最小的一组检查。

## 运行 StringUtils.newStringUsAscii
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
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
外层方括号来自打印辅助函数，可用来辨认空串和数组边界。

最后一行是本站追加的对照。原调用 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9v"))` 改为 `StringUtils.newStringUsAscii(Base64.decodeBase64("Zm9vx"))` 后，返回 `foo`。

## 资料与延伸阅读
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [只去除第一处正则匹配（StringUtils.removeFirst）](/zh/blog/java-api-stringutils-removefirst/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
把规则应用到用户文字之前，增加含重音的字母、全角数字或混合大小写的样本。协议字段与显示名称经常需要不同的字符范围。

## 思考
把 `StringUtils.newStringUsAscii` 用在自己的数据里，哪一种输入必须与 `foo` 对应的情况分开处理？
