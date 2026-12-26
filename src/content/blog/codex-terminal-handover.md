---
title: "Hand a Codex terminal session to the next developer"
description: "Use a tiny Java program to practise reading grouped commands, preserving failure evidence and reproducing a fix in a fresh terminal."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"guide","topic":"work"}
tags: ["Applied AI","Codex","CLI","Java"]
featured: false
draft: false
summaryZh: "用一段读取文件的 Java 程序练习展开终端命令、提取失败证据和重新执行，让交接记录保留真实的工作目录与退出码。"
---

Suppose a colleague sends you a message. “The tests passed in Codex.” You pull the latest code and immediately get a missing file error. Eventually you discover that the successful run used a different directory containing an input left over from yesterday.

The [Codex 0.179.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.179.0) describe expanding individual commands in grouped terminal entries and copying transcript text in selection mode. Use the following local exercise to practise a handover. An ordinary terminal can produce the same evidence.

## Plant an easy dependency to overlook

Start in a fresh directory. Save this program as `CountRows.java` and use JDK 17. The program looks for input in its process working directory.

```java
import java.nio.file.*;
public class CountRows {
    public static void main(String[] args) throws Exception {
        System.out.println(Files.readAllLines(Path.of("rows.txt")).size());
    }
}
```

In PowerShell, switch to the new directory containing just the source file. Run `java CountRows.java`. Expect `NoSuchFileException` because `rows.txt` is missing. Keep that error and use `Test-Path -LiteralPath .\rows.txt` to confirm the result is `False`. The write command below replaces an existing file.

Choose one route. Ask the assistant to create the file in this directory with just two lines, red and blue, and rerun the program, or run the three commands below yourself.

```powershell
Set-Content -Path rows.txt -Value 'red','blue' -Encoding ascii
java CountRows.java
$LASTEXITCODE
```

Expect a line count of 2 followed by exit code 0.

## Find the input preparation step

Expand the command group and locate both the file creation and the Java invocation. Copy just the last command and the next engineer loses the setup step. Try this closing request.

> Write a five-line handover covering the relative working directory, JDK version, fixture command, verification command with expected output, and cause of the first failure. Mark anything missing from the transcript as unknown. Omit local usernames and environment values.

Move to another empty directory with only the source file and the handover. Follow the instructions and see whether you can reproduce the line count and exit code. Add any missing steps to the note.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `CountRows.java`

## Reflection

My colleague is looking for the 2. I’d ask them to scroll up a bit. Sandwiched between the failure and the successful run are the lines that created `rows.txt`. It takes a second to paste the final command into chat. The file doesn’t come along for the ride.

## A question to consider

Both developers run the same command from their respective project roots. A gets 2 and B gets 3. B has an empty directory and only the handover notes. Which lines does B need to recreate A’s test with a small sample?
