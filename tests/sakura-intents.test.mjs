import assert from 'node:assert/strict';
import test from 'node:test';
import { directAnswer } from '../workers/sakura-tools.js';
import { classify, planQuestion } from '../workers/sakura-routing.js';
import { mediaTask } from '../workers/sakura-specialists.js';

// Boundary cases exercise the same order as the Worker, with no external calls.
// "notice" means a city or supported day is missing. "weather" checks the exact city.
const examples = {
  draw:[
    "帮我生成一张图，风景是雨天",
    "我想让你根据春天生成一张海报",
    "你好，能帮我参考水墨画风画一只熊猫吗？",
    "我想请你画一只猫",
    "帮我参考夏天的云生成一张天空的图片",
    "Could you draw a cat?",
    "我想要一张海边的插画，请帮我生成",
    "可以帮忙生成一张春天的壁纸吗",
    "帮忙以水彩风为主题画一幅海报",
    "请帮我生成一张风景图",
    "按前面的例子，画一只小猫",
    "Please generate an illustration of a rainy street",
    "我想让你画一张海报",
    "能帮我根据下面的描述绘制一幅漫画吗",
  ],
  ocr:[
    "可以帮我把这张图里的文字提取出来吗",
    "帮我把这张截图转成文字",
    "把图片里的字抄下来",
    "请识别这张图上的文字",
    "Could you extract the text from this picture?",
    "OCR this screenshot",
    "帮我识别一下截图里的文字",
    "从这张图提取数字",
    "请对这张图做 OCR",
    "这张图片上写了什么？",
    "Can you extract text from this image?",
  ],
  transcribe:[
    "帮我把这段录音转成文字",
    "请把这个音频转写为文字",
    "我有段语音，麻烦帮忙转文字",
    "Could you transcribe this recording?",
    "Transcribe this audio",
    "把录音转换成文字",
    "转写这段语音",
    "Please convert this audio to text",
    "帮我整理这段录音成文字",
    "把我这段语音转成文字",
  ],
  vision:[
    "图里是什么？",
    "这张图片上是什么动物？",
    "描述一下这张照片里的内容",
    "帮我看一下这张图里有什么",
    "能帮我描述一下这张照片吗",
    "这张图片里有几个人？",
    "Can you describe this photo?",
    "What is in this image?",
    "帮我分析这张截图",
    "看图回答问题",
    "请看看这张照片",
    "Can you tell me what is in this photo?",
  ],
  write:[
    "生成一段描述图片的文案",
    "生成一篇关于图片生成的文章",
    "生成一段介绍海报设计的文字",
    "请写一篇有关 Java 代码风格的文章",
    "Write an article about writing code",
    "根据昨天的素材生成一篇图片识别的教程",
    "生成图片的提示词，海边有一只猫",
    "帮我写一封英文邮件，关于当前天气",
    "你好，帮我写一段关于天气的文案",
    "帮我写一篇关于 Python 的科普文章",
    "给我一段生成图片的提示词",
    "请帮我润色这段代码注释",
    "把这段话改得更正式",
    "Write a story about a Python developer",
    "Draft a short weather report from the following text: sunny",
    "帮我总结以下内容：今天的新闻很好",
    "总结一下下面这段话",
    "帮我写一个短篇小说",
    "生成一张海报的提示词",
    "写一篇介绍人工智能在程序员日常工作中应用的文章",
    "用中文写一封关于 Python 的邮件",
    "写个关于程序员的故事",
    "帮我写段描述天气的文案",
    "写一段关于天气的中文简介",
    "总结以下这段话：Python 适合初学者",
    "帮我写个图片生成提示词，主角是一只猫",
    "帮我为这张图片写一段文案",
    "Summarize this news excerpt: The weather was hot today",
    "Turn this into a polite email: I need access",
    "把图片中的文字润色一下",
  ],
  translate:[
    "把“生成一张图片”翻译为英文",
    "Translate this article about weather into French",
    "请翻译这段代码注释",
    "把“今天星期几”翻译为中文",
    "帮我把“深圳天气如何”翻成英文",
    "“今天天气怎么样”用英语怎么说？",
    "请把这句话转成英文：天气晴朗",
    "Translate the latest news headline into Chinese: Hello",
    "把这段 Java 代码中的注释译成中文",
    "用日语怎么说“你好”",
    "将这句话译为英文：今天真好",
    "Translate “what time is it?” into Chinese",
    "把这段翻译一下",
    "帮我把这句翻译为英文",
    "翻译 “今天天气怎么样”",
    "把“你好”翻译成日文",
    "将下列新闻译为英文",
    "请翻译这句话：Generate an image of a cat",
    "请将这段录音的转写文本翻译成英文",
    "Can you translate this into Spanish?",
    "“你好”英文怎么说",
    "What is “good morning” in Chinese?",
    "帮我把今天的会议记录翻译一下",
  ],
  code:[
    "写个程序帮我生成图片",
    "生成图片接口怎么调用？",
    "我想实现一个 OCR 的接口",
    "帮我分析Python的报错",
    "Explain this Python function",
    "帮我生成代码：把文本翻译成英文",
    "帮我写一个 Java 函数",
    "用 Python 写一个翻译工具",
    "用Python获取今天的天气",
    "分析这段 SQL 查询慢的原因",
    "解释这个报错：TypeError",
    "请用代码画一张流程图",
    "写一个识别图片文字的 Python 脚本",
    "写一段正则表达式匹配邮箱",
    "Write a Python function to translate a string",
    "如何调用天气 API？",
    "如何在Python中实现翻译功能？",
    "写一个 Java 接口用于计算金额",
    "写一段把文本翻译成中文的 Python 程序",
    "帮我写个将语音转文字的脚本",
    "写个程序比较两个文件",
    "用Python读出图片中的文字",
    "帮我写个脚本显示今天日期",
    "用 Java 获取今天的日期",
    "我在写一个聊天程序，为什么会报错？",
    "使用 Java 实现两数之和",
    "如何给 API 添加缓存？",
    "生成一段 Python 代码来比较两个 JSON",
  ],
  reason:[
    "比较语音转文字和 OCR 的成本",
    "生成图片和提取图片文字有什么区别",
    "对比两种图像生成方法",
    "比较 Python 和 Java 的优缺点",
    "Python 和 Java 有什么区别",
    "帮我分析两套部署方案的利弊",
    "求解方程 2x+5=15",
    "Compare SQL and NoSQL",
    "对比人工翻译和机器翻译的优劣",
    "100 乘 25 等于多少",
    "请计算 8*7 的值",
    "对比 Redis 和 MySQL 的区别",
    "分析下 SQL 和 NoSQL 的区别",
    "Java 和 Python 哪个更好",
    "帮我比较现在买还是明年买哪种划算",
    "比较两种翻译模型的准确率",
    "Compare a translation service with an offline dictionary",
    "对比两个方案的成本",
    "What is the difference between a compiler and an interpreter?",
  ],
  chat:[
    "生成图片需要多长时间？",
    "识别图片文字要收费吗？",
    "OCR的英文全称是什么？",
    "怎么写一篇文章？",
    "什么是语音转录？",
    "请解释翻译技术的原理",
    "为什么数据库会有事务？",
    "为什么天气预报不准",
    "语音转文字好用吗",
    "为什么要带伞？",
    "Is there a way to transcribe voice?",
    "Do not create an image.",
    "什么是机器翻译？",
    "介绍一下机器翻译的原理",
    "语音转文字和 OCR 的关系是什么？",
    "如何把语音转成文字？",
    "能解释一下天气预报的工作原理吗",
    "什么是 OCR 识别？",
    "什么是计算机？",
    "计算机网络是什么",
    "OCR 是什么意思",
    "What is speech recognition?",
    "Explain how to generate a picture",
    "推荐几个翻译工具",
    "生成图片的模型有哪些",
    "今天天气这几个字的拼音是什么",
    "怎么用 OCR？",
    "为什么要转写音频？",
    "什么是大模型翻译？",
    "什么是 SQL？",
    "推荐个语音转文字的软件",
    "推荐一款文本翻译软件",
    "为什么下雨后会有彩虹？",
    "能不能介绍一下 OCR 的使用方法？",
    "今天这个词是什么意思",
    "怎么看天气预报？",
    "Explain how OCR works",
    "我想了解语音转文字",
    "现在几点用法语怎么说的语法",
    "语音转文字是什么意思",
  ],
  site:[
    "本网站作者是谁",
    "Who owns this website?",
    "你好，请问你是谁",
    "介绍一下本站",
    "请问你能做什么",
  ],
  research:[
    "查一下今天新闻中提到的 Python 库",
    "站内有没有写过机器翻译相关文章",
    "Search for articles on this website about weather",
    "请给我找一篇本站的代码教程",
    "这个网站最近有哪些新文章？",
    "总结本站关于 Java 的文章",
    "总结最新新闻",
    "帮我搜索本站有关翻译的文章",
    "帮我找站内讲天气的文章",
    "查一下今天人工智能的最新动态",
    "本站最近更新了什么",
    "查查本站的 Python 教程",
    "Find the latest translation guide on this site",
    "本站有哪些 Python 教程",
    "请帮我查找站内和语音转文字有关的文章",
    "本站有哪些关于生成图片的文章",
    "Search this site for articles about code",
    "Find articles about Python on this site",
    "查查最新的 Java 发布说明",
    "有哪些关于图像处理的文章",
    "在本站找一下关于翻译的教程",
    "给我搜一下网站上的天气 API 教程",
    "请查一下最新的天气预报技术新闻",
    "最近 AI 有哪些大新闻",
    "总结这篇文章的主要观点",
    "找找本站最近的技术文章",
    "找一下关于 Python 的文章",
    "搜索阅读室里鲁迅的小说",
    "请帮我搜一下本站关于新闻的内容",
    "今天最新的 Python 版本是什么",
    "Which articles discuss Python on this website?",
    "本站作者最近写了什么？",
  ],
  clock:[
    "现在几点了",
    "你好，请问今天几号",
    "请告诉我今天星期几？",
    "What time is it?",
    "Could you tell me what day it is today?",
    "今天是星期几？",
    "能告诉我现在几点了吗",
    "请问今天星期几",
    "今天是什么日期",
    "What day is it today?",
  ],
  weather:[
    "深圳今天天气怎么样",
    "明天深圳会下雨吗",
    "你好，帮忙看看深圳明天的天气如何",
    "想知道明天深圳要不要带伞",
    "Can you tell me the weather in Tokyo tomorrow?",
    "天气预报：深圳",
    "帮我看看深圳的天气吧",
    "明天在深圳需要带伞吗",
    "今天深圳气温多少度？",
    "Weather in Tokyo today?",
    "请问深圳会不会下雨？",
    "可以帮我看一下深圳的天气吗",
    "请查一下今天北京天气",
    "深圳天气怎么样呀？",
    "What is the weather like in Tokyo today?",
    "Will it rain in Tokyo tomorrow?",
  ],
  notice:[
    "今天天气怎么样",
    "深圳下周天气怎么样",
    "How is the weather today?",
    "我这里明天会下雨吗",
  ],
};

for (const [expected,queries] of Object.entries(examples)) {
  test('automatic routing before optional model classification: '+expected,async()=>{
    for (const question of queries) {
      const data={mode:'ask',question,lang:/[\u3400-\u9fff]/.test(question)?'zh':'en'};
      const cities=[];
      const send=async url=>{
        cities.push(new URL(url).searchParams.get('name'));
        throw Error('offline weather stub');
      };
      const task=mediaTask(question,'auto',null);
      const direct=task ? null : await directAnswer(data,send);
      if (expected==='weather') {
        const city=question.match(/北京|深圳|Tokyo/)?.[0];
        assert.ok(city,question);
        assert.deepEqual(cities,[city],question);
        continue;
      }
      assert.deepEqual(cities,[],question);
      assert.equal(task || direct?.provider || classify(data).role,expected,question);
    }
  });
}

test('a document match must not take over a clear classified task',async()=>{
  const data={mode:'ask',question:'你好，请帮我把这个说得更委婉一点'};
  for (const role of ['translate','write','code','reason','research','chat']) {
    const plan=await planQuestion(data,{mode:'auto'},null,async input=>{
      assert.equal(input,'把这个说得更委婉一点');
      return role;
    });
    assert.equal(plan.role,role);
    assert.equal(plan.routing,'qwen');
    assert.equal(plan.goal,['chat','research'].includes(role)?'search':'general');
  }
  for(const invalid of ['review','reply','draw','off','toString','constructor',null]) {
    const plan=await planQuestion(data,{mode:'auto'},null,async()=>invalid);
    assert.equal(plan.routing,'fallback');
    assert.equal(plan.role,'chat');
  }
});

test('attachments and explicit actions have priority over text and discussion of tools',()=>{
  for (const mode of ['ocr','vision','draw','transcribe'])
    assert.equal(mediaTask('介绍一下语音转文字工具',mode,null),mode);
  const image={url:'data:image/png;base64,local'};
  assert.equal(mediaTask('帮我把这张图里的文字提取出来','auto',image),'ocr');
  assert.equal(mediaTask('提取这张图里的文字并翻译成英文','auto',image),'vision');
  assert.equal(mediaTask('画一只小猫','auto',{audio:{}}),'transcribe');
  assert.equal(mediaTask('不要生成图片，请写一段提示词','auto',null),'');
});
