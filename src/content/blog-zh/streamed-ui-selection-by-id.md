---
title: "AI 还在生成列表，刚选中的车次怎么变了？"
description: "用 20 行 JavaScript 重现流式列表的选择漂移。给新增、改价和下架三个事件分别写出可验证的界面行为。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","JavaScript","ChatGPT","UI"]
featured: false
draft: false
---

你问助手“周五回家哪趟车便宜”。屏幕上先出现两趟，你点了排在第一的 R7。过了半秒，更便宜的 T3 到了，列表重新排序，蓝色的选中标记还停在第一行。等你按下确认，购物车里装的是 T3。

## 为什么边生成边操作需要单独测试

OpenAI 12 月 18 日的[技术文章](https://openai.com/index/how-we-built-intelligent-ui)介绍了 ChatGPT 的 Intelligent UI。服务器把模型输出编译成程序，客户端运行时维护执行和交互，各平台用自己的原生组件呈现答案。界面可以在响应仍在传输时接受操作。

上面的车票故事是一个独立的前端练习。只在所有数据到齐以后点一次，很容易放过这个问题。我们得把点击插到两次数据到达之间。

## 把“第一行”和“我选的车”同时打印出来

把下面的 JavaScript 粘到本站[代码实训室](/zh/ai/lab/code/)运行。车次和票价都是虚构的，先假定每个车次在这份查询中唯一。

```javascript
const trips = new Map();
let chosen = null;
function arrive(id, fare) {
  trips.set(id, { id, fare });
}
function rows() {
  return [...trips.values()].sort((a, b) => a.fare - b.fare);
}
arrive("R7", 80);
arrive("K2", 95);
chosen = rows()[0].id;
arrive("T3", 70);
console.log(rows()[0].id, chosen);
arrive("R7", 85);
console.log(trips.get(chosen).fare);
trips.delete("R7");
console.log(trips.get(chosen)?.id ?? "choose again");
```

第一行会印出 `T3 R7`。前者是当前最低价，后者是点击时记下的车次。第二行是 85，因为同一个 R7 后来改了价。最后一行提示重新选择，原来的票已下架。

把 `chosen = rows()[0].id` 改成只保存行号 0。等 T3 插入后，再按这个行号读取 `rows()[0].id`，就能重现确认时车次被换掉的过程。界面渲染时用 `row.id === chosen` 决定勾选状态。选项旁的价格则从当前记录读取。

## 给确认按钮写一份更严格的约定

在真实订单里，同一个车次还分日期、出发站和席别。让后端签发本次报价的稳定标识，另存用户点选时看到的金额和报价版本。插入新行时保留选择，改价时显示金额变化并等待确认，下架时关闭提交入口。成交前由服务端再核验一次。

如果把几次查询混在同一页，还需要查询 ID。读者已经把日期改成周六，周五那条迟到的便宜票就该留在旧查询里。

## 读后有感

这段演示里，我会把回放速度调慢，专看点中 R7 之后的半秒。T3 便宜，当然可以排第一，蓝色的勾却得跟着我选的车次走。等列表排稳了才开始点，反而看不到这场换座。

## 思考

你选中 R7 时票价是 80，后来降到 75，又回到 80。数字没变，报价版本已经换了。按下购票之前，你还想再确认哪几项？
