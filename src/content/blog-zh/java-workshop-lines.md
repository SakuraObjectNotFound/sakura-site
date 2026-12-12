---
title: "多行备注末尾有几个空行"
description: "编辑器保存时可能带上结尾换行，导入器按行数收费前要核对边界。"
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-04-21，本文首次发布于 2026-12-12。

编辑器保存时可能带上结尾换行，导入器按行数收费前要核对边界。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a\n","a\n\n",""}) {
            System.out.println(s.lines().count());
        }
    }
}
```

## 核对输出

```text
1
2
0
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [用固定地区生成协议键](/zh/blog/java-workshop-locale-key/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
把视觉上的末尾光标算成记录，会让导入预览多出一条。

## 思考
这三个返回值中，哪一个最应该作为回归用例？如果只保留它，还会漏掉哪种输入？
