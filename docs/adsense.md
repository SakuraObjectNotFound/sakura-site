# AdSense 审核与试投

## 审核期

PUBLIC_ADSENSE_MODE 留空或设为 off。正式域名沿用发布商元标记和根路径 /ads.txt。二者可用于[关联网站](https://support.google.com/adsense/answer/7584263?hl=zh-Hans)。不要向全站布局、站点代理或标签管理器额外注入广告代码。

在 AdSense 的“网站”里查看[网站状态](https://support.google.com/adsense/answer/12170222?hl=en)，检查 ads.txt 和政策中心。在后台网站获批、广告单元和同意管理完成配置之前，保留关闭状态。

## 准备试投

1. 站点获批后，在 AdSense 建立 250 × 250 展示广告单元，取代码中的 data-ad-slot。关闭此站自动广告、锚定和插屏。核对发布商与生产域名一致。
2. 本实现使用 Cookiebot CMP。准备该域名的 Domain Group ID，确认它仍在 [Google 认证名单](https://support.google.com/admanager/answer/13554116)内。与其他 CMP 或重复征求同意消息同时启用会造成冲突。先确认要使用的服务、区域、供应商列表、政策文本与后台设置。这里的公开标识不含访问令牌。
3. 在 CMP 中开启 IAB TCF、Google 广告产品供应商与适用的地区消息，设为主动选择，提供中英文的接受、拒绝、调整和撤回入口。使用手动脚本控制，其他同意前加载的服务需另行核对。核查 [Cookiebot API](https://www.cookiebot.com/en/developer/)、[Google TCF 要求](https://support.google.com/adsense/answer/9804260)及[隐私披露](https://support.google.com/adsense/answer/1348695?hl=zh-Hans)。实际地区和业务的适用性需在上线前再确认。
4. 由 Workers Builds 构建环境传入下列变量，变更后重新构建。运行时修改变量不会改掉已生成的静态页面。预览和测试分支保持 off。不要将控制台密钥作为公开变量。

| 构建变量 | 用途 |
| --- | --- |
| PUBLIC_ADSENSE_MODE | off 默认关闭，pilot 仅限下方名单 |
| PUBLIC_ADSENSE_SLOT | 10 位展示单元编号 |
| PUBLIC_COOKIEBOT_ID | 域名组 UUID |
| PUBLIC_ADSENSE_LANGUAGES | zh 默认仅中文，可用 en 或 zh,en |

本机验证开启分支时，在独立终端内设置测试用变量，再运行 npm run build。测试脚本用 Playwright 拦截所有请求并返回本地响应。以下示例编号仅用于离线测试，切勿部署这份 dist。浏览器测试可用已安装的 Edge 或通过 CHROMIUM_PATH 指定 Chromium。关闭测试终端后，从正常环境重建 off 产物。

```powershell
$env:PUBLIC_ADSENSE_MODE = 'pilot'
$env:PUBLIC_ADSENSE_SLOT = '1234567890'
$env:PUBLIC_COOKIEBOT_ID = '00000000-0000-4000-8000-000000000001'
$env:PUBLIC_ADSENSE_LANGUAGES = 'zh,en'
npm run build
python scripts/check-ad-browser.py dist --mode on
```

审核期在未设置上述测试变量的终端运行 npm run build 和 python scripts/check-ad-browser.py dist --mode off。使用 CI 和终端继承的环境变量，确保 Astro 与 Node 产物检查读到相同值。

## 投放范围

src/data/advertising.mjs 限制域名、语言和文章。五篇分别是聊天历史、解码分数、混合检索、断电恢复、向量索引切换。每篇最多一个展示位，放在完整案例间、下一节锚点之前。单元出现前预留固定尺寸。正文宽度不足或读者已看到该处时跳过。阅读室、工具、练习、游戏、账号、讨论及其他页面不设广告位。

试点文章链接中的 ?discussion=1#community 打开原讨论和引用工具，所有带查询参数的文章都不加载 CMP 或广告，旧文 ?from= 与收藏仍使用原线程。站点仍需持续检查举报和评论。见[用户内容责任](https://support.google.com/adsense/answer/1355699?hl=en-GB)。

src/data/ad-consent.mjs 仅在明确选择、营销许可和有效地区信号齐备后允许投放。适用 TCF 时还核对 TC 字符串、Google 供应商、用途和发布商限制。TCF 不适用时，只有 CMP 确认 GDPR、CCPA、LGPD 均不适用且已主动选择才允许。状态不明、全局隐私控制信号、浏览器存储不可用、CMP 加载错误或超时，均关闭投放。仅请求[非个性化广告](https://support.google.com/adsense/answer/9042142?hl=en)。广告同意服务会先在试点文章和隐私页初始化，隐私页不加载广告。

## 上线验收与回退

核对真实 CMP 配置和地区信号后，先开启中文小范围试投。用浏览器网络面板验证拒绝、延迟、重新同意、撤回、跨标签页、深链接和无广告讨论。测试应使用替身，切勿自行点击真实广告。继续监测布局跳动、阅读完成、练习入口、误触和广告政策提醒。

发现越界请求、覆盖内容、误触或政策风险时，设 PUBLIC_ADSENSE_MODE=off 重新发布，或回滚到已验收的 off 版本。复查产物输出 Consent-gated placements: 0，核实中英文隐私页显示关闭、文章恢复原讨论、网页没有广告和 CMP 请求、根目录验证记录还在。
