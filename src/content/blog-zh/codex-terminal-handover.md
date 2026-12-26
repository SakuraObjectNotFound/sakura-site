---
title: "让 Codex 跑完测试后，留下一份同事能复查的交接记录"
description: "用一段读取文件的 Java 程序练习展开终端命令、提取失败证据和重新执行，让交接记录保留真实的工作目录与退出码。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"guide","topic":"work"}
tags: ["AI 实践","Codex","CLI","Java"]
featured: false
draft: false
---

同事发来一句“我这边 Codex 已经跑绿了”。你拉到最新代码，刚运行就收到找不到文件的提示。问了半天才发现，测试在另一个目录里执行，那里留着一份昨天生成的输入文件。

[Codex 0.179.0 的发行记录](https://github.com/openai/codex/releases/tag/rust-v0.179.0)提到终端界面可以展开成组的命令，也支持在选择模式下复制会话文字。下面用一个完全本地的小任务练习交接。即便在普通终端里手工执行，也能得到同一套证据。

## 给任务留一个容易忽略的依赖

在新的空目录把下面的程序存为 `CountRows.java`，使用 JDK 17。它从进程当前目录寻找输入文件。

```java
import java.nio.file.*;
public class CountRows {
    public static void main(String[] args) throws Exception {
        System.out.println(Files.readAllLines(Path.of("rows.txt")).size());
    }
}
```

先在 PowerShell 里运行 `java CountRows.java`。首次应看到 `NoSuchFileException`。让助手在这个目录里创建只含两行普通文本的 `rows.txt`，保留刚才失败的原因，再重跑。手工操作时可以执行下面三行。执行前先用 `Test-Path -LiteralPath .\rows.txt` 确认结果为 `False`。下面的写入命令会覆盖同名文件。

```powershell
Set-Content -Path rows.txt -Value 'red','blue' -Encoding ascii
java CountRows.java
$LASTEXITCODE
```

正常输出先是 2，再是退出码 0。

## 在会话里找出谁准备了输入

打开命令组，依次核对创建文件和运行 Java 的命令。如果只复制最后一条，接手的人就会丢失准备步骤。给助手的收尾要求可以写成这样。

> 写一份五行交接。逐行列出相对工作目录、JDK 版本、样本生成命令、复查命令与预期输出、初次失败的原因。把无法从记录里确认的内容标成待查。省略本机用户名和环境变量值。

最后换一个空目录，只带走源文件和这五行说明。按说明执行一遍，看看能不能得到两行输入和相同的退出码。若回放失败，把缺失的那一步补回说明。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `CountRows.java`

## 读后有感

看见终端打出 2，先别关窗口。我想把上一条“找不到文件”也留下来，连同中间创建两行文本的那几步。只抄最后一条成功命令交给同事，文件可不会跟着命令一起过去。

## 思考

同事按的是编辑器里的运行按钮，你用的是终端。两边结果不同，你会先请他发来哪个目录的名字？
