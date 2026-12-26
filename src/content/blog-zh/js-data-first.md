---
title: "召回率怎么会是 NaN%？从四张电影票读懂 JavaScript"
description: "AI 专项的 JavaScript 入门。拆解数组与 Set、排序比较、下标和名次、&&、缺字段与空值，学会从输出倒查第一处出错的值。"
pubDate: "2026-12-27"
tags: ["JavaScript", "Set", "AI", "NaN"]
featured: false
draft: false
---

电影院门口有四张纸票，号码依次是 8、8、5、2。第二张是补印的。数纸片有四张，数座位只有三个。把这件事交给电脑，屏幕偏偏说 `NaN%`。多出来的百分号看着还挺正式。

## 先让机器单独报数

打开[自由编程](/zh/ai/lab/code/#scratch)，选 JavaScript，整段粘贴，点运行。`const` 给东西起一个不能重新绑定的名字，`console.log` 把括号里的值打到控制台。`//` 右侧留给人看。

```javascript
const tickets = [8, 8, 5, 2]
const seats = new Set(tickets)
console.log(tickets.length)
console.log(seats.length)
console.log(seats.size)
console.log(100 / seats.length)
```

四行依次是 `4`、`undefined`、`3`、`NaN`。数组保留位置和重复项，`length` 能读到这里的四个位置。`Set` 只记不同的值，数量写作 `size`。读一个不存在的属性通常拿到 `undefined`。让它参与这个除法，结果就是 `NaN`，意思是得不到有效的数字。给结果拼个百分号，毛病还在。

把第二张换成 6。第一行不动，第三行加一。以后算任何比率，先独立打印分子和分母，再问一句，补印一张票该不该改变这个数？把临时打印删掉再交卷，专项练习连输出的行数也会比。

## 数组的第一位住在零号房

```javascript
const queue = [8, 5, 12]
const ordered = [...queue].sort((a, b) => a - b)
for (let i = 0; i < ordered.length; i++) {
    console.log(i, ordered[i])
}
```

`[...queue]` 复制一份再排，原队伍还在。箭头左边是拿来比的两张票，右边算出一个数。负值表示把前者排在后者前面，正值相反，零表示同位次，稳定排序会留下两张票原来的先后顺序。拿 5 和 12 试，5 减 12 为负，所以 5 排在前。没给数字比较方法时，默认会按字符串顺序排，12 反倒可能跑到 5 前头。

`let` 取的名字可以改指向。`i++` 每次把下标加一。输出三对数，0 和 5，1 和 8，2 和 12。人喊第一名时，机器正指着第零格。要是拿它直接当除数，正数除以零在这里会得到 `Infinity`。这和上面的 `NaN` 给出了两条不同的排查线索。

## 两扇门都要开

```javascript
const entry = { paid: true, code: "" }
console.log(entry.paid === true && entry.code !== "")
console.log(entry.row)
console.log(null !== undefined)
```

第一行是 `false`。`===` 要求值和类型都相符，`!==` 问是否严格不相等。`&&` 先看左边，在这里左边为真才去看右边。钱交了，票码还是空字符串，两道检查只过了一道。把票码改成 `"0"`，它有一个字符，和空字符串不同。

第二行是 `undefined`，对象里根本没写排号。第三行是 `true`，明确留下一个 `null` 和没有取到值可以分开处理。如果记录本身就是 `null`，直接读它的 `.row` 会报错。先确认记录存在，再往里面找。若要严格区分字段不存在和字段恰好存了 `undefined`，用 `Object.hasOwn(entry, "row")` 查这个对象自己的键。

## 刚好十分钟，算不算该休息了

写一句规矩。累计走满十分钟就歇一歇。三段路，先走两分钟，再走四分钟，最后又走四分钟。站在长椅前，还有必要再多走一步吗？

```javascript
const times = [2, 4, 4]
const minutes = times.reduce((soFar, next) => soFar + next, 0)
console.log(minutes >= 10 ? "break" : "keep going")
for (const row of [{}, { note: null }, { note: "" }, { note: 0 }]) {
    console.log(row.note == null, row.note === null)
}
```

`reduce` 从括号末尾给的初始值 0 出发。箭头左边第一个名字接住前一次的结果，第二个名字是下一段路。三步依次得到 2、6、10。`>=` 把刚好相等也算进来。问号前面的判断成立，选冒号前的 `"break"`，否则选冒号后的 `"keep going"`。这种有两个选项的写法叫三元表达式。只删掉等号，刚刚好十分钟的人就要继续走。把数组换成空数组，初始的 0 又能帮上一回忙。

下面四行分别是 `true false`、`true true`、`false false`、`false false`。在这里用双等号和 `null` 比较，缺字段得到的 `undefined` 和显式的 `null` 都会被选中。三等号只认后者。空串和数字零有各自的含义，换成笼统的“有没有值”会把它们也拦下来。做接收回执的题，先把几种输入各放一张小纸片，判断一次就挪走一张，看看下一行还需要防着谁。

## 回到练习页

专项的 `solve` 收到不同批次的数据。保留函数头和末尾的示例调用，先只动函数里的一处。示例跑通还会换输入，别把纸票总数直接写进去。遇到成对的数据，先拿笔把两列对齐。遇到金额或速度，先给每个数写上单位。一秒有一千毫秒，一百万个词元的价钱也不能直接拿来乘一个词元。单位写对了，许多乘除号就自己找好了位置。

## 读后有感

对着 `NaN%` 反复调整小数位，想想就好笑。前面没数，后面倒认真地给它留了两位。现在碰到这种输出，我愿意先委屈一下控制台，让每个参与运算的数都出来报个到。

## 思考

一张票退了又重买，票号变了，座位没变。如果经理要看今天卖过几张票，保洁要看今晚收几个座位，两个人各该用什么做去重依据？
