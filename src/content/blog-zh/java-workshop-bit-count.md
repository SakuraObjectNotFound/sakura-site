---
title: "统计功能开关位图中的启用项"
description: "一排开关挤进一个数，数数今天谁亮着。兼容性报表只要开启项数量，一个整数位图可以在解码边界完成统计。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-06-10，本文首次发布于 2026-12-12。

兼容性报表只要开启项数量，一个整数位图可以在解码边界完成统计。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","5","15"}) {
            System.out.println(Integer.bitCount(Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
0
2
4
```

## 开关没动，为什么突然亮了二十五盏灯

设备只发一字节，值为十六进制 80。有人把接收缓冲区的 `byte` 直接交给统计函数。另一份日志先做无符号转换。两个人都坚称自己读的就是那一个字节。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
byte flags = (byte) 0x80;
int wide = flags;
int field = Byte.toUnsignedInt(flags);
System.out.println(Integer.toHexString(wide) + " " + Integer.bitCount(wide));
System.out.println(Integer.toHexString(field) + " " + Integer.bitCount(field));
System.out.println(Integer.bitCount(field ^ 0x81));
```

**新增输出**

```text
ffffff80 25
80 1
1
```

有符号扩宽把最高位复制到了新增的 24 位上。统计函数按整个 32 位整数工作，于是原来的 1 加上 24 份复制品，得到了 25。无符号转换把计数限制在设备真正发来的八位里。

最后一行换了问题。两次采样分别是 80 和 81，异或后只剩变化的最低位。若要统计本次新开的开关，再把变化位和新值按位与，便能排除刚关闭的位。

## 资料与延伸阅读

- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [用定宽十六进制记录单字节状态](/zh/blog/java-workshop-hex-log/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [归并资源路径中的点段](/zh/blog/java-workshop-path-normal/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

保留位也会被计数；协议包含保留位时先和可用位掩码相与。

## 思考

把 32 位整数的最高位单独置为 1，结果会是负数。此时有几个开关打开？
