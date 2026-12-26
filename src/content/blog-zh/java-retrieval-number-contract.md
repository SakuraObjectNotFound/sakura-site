---
title: "检索条件明明写了大于，为什么相邻的两个编号会打平？"
description: "把 Spring AI 与 LangChain4j 的数值过滤更新合在一组测试里，检查浮点舍入、十进制相等和编号字符串的含义。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","Spring AI","LangChain4j","RAG"]
featured: false
draft: false
---

一批产品目录按递增序号同步。程序保存上次读到的序号，下次只查比它大的记录。偏偏有一天，紧挨着的下一条记录消失了。把两个序号打印出来，肉眼能分清，比较结果却是相等。

这道题来自两条维护记录。[Spring AI 2.0.4](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.4)修正了 S3 过滤里的数值精度问题。[LangChain4j 1.19.8](https://github.com/langchain4j/langchain4j/releases/tag/1.19.8)在 Azure AI Search 相关改动中提到按数值比较数字。下面用 Java 17 做一份独立的输入测试，可以带到任一适配器旁边。

## 从两个连续的整数开始

执行 `java FilterNumbers.java`。第一对数选在 2 的 53 次方旁边。这里的 `double` 已经无法逐个表示每个相邻整数。

```java
import java.math.BigDecimal;

public class FilterNumbers {
    static boolean above(String value, String limit) {
        return new BigDecimal(value).compareTo(new BigDecimal(limit)) > 0;
    }

    public static void main(String[] args) {
        String x = "9007199254740993", y = "9007199254740992";
        System.out.println(Double.parseDouble(x) > Double.parseDouble(y));
        System.out.println(above(x, y));
        var a = new BigDecimal("3.0");
        var b = new BigDecimal("3.00");
        System.out.println(a.equals(b));
        System.out.println(a.compareTo(b) == 0);
        System.out.println("007".equals("7"));
    }
}
```

第一行先把两串数字转成 `double`。这时两边的值都成了 9007199254740992，所以大于比较打印 `false`。第二行的 `above` 直接拿原字符串构造 `BigDecimal`，尾数 3 和 2 还在，大于比较打印 `true`。

查同步程序时，先在 JSON 解码后停一下。假如这一步已经把序号读成了同一个数，后面换比较方法也猜不出哪条的末位曾经是 3。

第三、四行也是 `false` 和 `true`。[BigDecimal 文档](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html)对相等和数值顺序有不同约定。`equals` 会检查小数位表示，`compareTo` 只比较数值。最后一行是 `false`，因为货架号是字符串，前导零属于业务编码。

## 把测试接到真实索引

在隔离的测试集合里写入两条文本完全一致、序号相邻的记录。选择能精确承载这些值的字段类型。先按编号读回两条，确认存储层保住了末位，再用较小的值做严格下界查询，只应得到较大的那条。

若存储字段本身只支持浮点数，先改字段设计。可以把顺序值保存在支持长整数的数据库里，向量索引只携带稳定文档 ID。将过滤放在哪一层，还得结合召回数量单独验收。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `FilterNumbers.java`

## 读后有感

序号、尺寸、货架号，排成三列，瞧着都像数字。货架号要是少个前导零，我去仓库找货就知道了。序号末位悄悄变一下，“下一页”却可能少掉一件货，连个空位也不留。

## 思考

把 `9007199254740993` 和 `9007199254740992` 都先转成 `double`，再把得到的值交给 `BigDecimal`。这时候比较大小，大的那条还能单独入选吗？把转换往前挪到读入原始字符串那一步，再跑一次。
