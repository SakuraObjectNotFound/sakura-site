---
title: "从下载地址保留原始转义"
description: "对象存储键里允许编码后的斜杠，读路径时需要知道分隔符是否原本就是斜杠。"
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

文件名里的斜杠写作 %2F。先解码再切分路径，就会平白多出一级目录。先看原始路径里真正的分隔符在哪里。

## Java 17 · `java Demo.java`

```java
import java.net.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"https://a.invalid/x%2Fy","https://a.invalid/x/y","https://a.invalid/%20"}) {
            System.out.println(URI.create(s).getRawPath());
        }
    }
}
```

**输出**

```text
/x%2Fy
/x/y
/%20
```

## 同样显示成两级目录，原始路径差在哪

相册里有一张图，文件名本身包含斜杠这个业务分隔符。另一张图确实放在子目录里。日志只记解码后的路径，两次请求看起来就像重放了同一条记录。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
for (String s : new String[]{"/x%2Fy", "/x/y", "/x%252Fy"}) {
    var u = URI.create(s);
    int segments = u.getRawPath().substring(1).split("/", -1).length;
    System.out.println(segments + " " + u.getRawPath() + " " + u.getPath());
}
```

**新增输出**

```text
1 /x%2Fy /x/y
2 /x/y /x/y
1 /x%252Fy /x%2Fy
```

前两行最后一列相同，第一列却分别是 1 和 2。第三行的百分号自己也被编码了一次，解码一次之后出现的 %2F 仍属于数据。反复解码直到看不见百分号，会把三个案例压成同一个结果。

我先按原始路径分段，再按约定解释单段内容。排查时把这三个样本从客户端送到测试服务，逐层核对路径。代理和框架可能在应用读到它之前就做过转换。

## 资料与延伸阅读

- [Java SE 17 · URI](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URI.html)
- [看清表单编码中的加号和空格](/zh/blog/java-workshop-url-form/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [将带尾零的整数精确还原](/zh/blog/java-workshop-decimal-exact/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

日志里同时保留原始形式和解释后的路径，更容易定位键不匹配。

## 思考

如果先解码再按斜杠切分，第一条路径会多出几个段？
