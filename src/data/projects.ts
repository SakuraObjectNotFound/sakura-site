export type Project = {
  name: string;
  description: string;
  descriptionZh?: string;
  status: 'In progress' | 'Planned' | 'Released';
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'ONF Energy · Deploy',
    description: 'Start here to run a sample storage station locally. Launch the server, console and mobile view together.',
    descriptionZh: '想先试用 ONF 储能，从这里开始。在本机一起启动示例电站、值班控制台和手机巡站。',
    status: 'Released',
    tags: ['Python', 'Demo', 'Deployment'],
    href: 'https://github.com/SakuraObjectNotFound/onf-energy-deploy',
  },
  {
    name: 'ONF Energy · Console',
    description: 'Check station readings, trace alarms to individual samples and review a simulated settlement across 96 intervals.',
    descriptionZh: '值班控制台可以查电站读数、追溯告警，再按一天 96 个时段核对模拟结算。',
    status: 'Released',
    tags: ['Vue', 'TypeScript', 'ECharts'],
    href: 'https://github.com/SakuraObjectNotFound/onf-energy-console',
  },
  {
    name: 'ONF Energy · App',
    description: 'Inspect devices on a phone, record how an alarm was handled and open the settlement breakdown in read-only mode.',
    descriptionZh: '在手机上巡站，查看设备快照、记录告警处置情况，也能只读查看结算明细。',
    status: 'Released',
    tags: ['Vue', 'TypeScript', 'Mobile'],
    href: 'https://github.com/SakuraObjectNotFound/onf-energy-app',
  },
  {
    name: 'ONF Energy · Server',
    description: 'Follow a measurement through the station API, from device registration to alarm history and simulated trading.',
    descriptionZh: '储能服务端提供电站和设备接口，可以追踪一条采样如何进入告警记录与模拟交易。',
    status: 'Released',
    tags: ['Java', 'Spring Boot', 'TDengine'],
    href: 'https://github.com/SakuraObjectNotFound/onf-energy-server',
  },
  {
    name: 'ONF Energy · Edge',
    description: 'Collect measurements at the station, keep a local queue during outages and resume uploads when the connection returns.',
    descriptionZh: '边缘网关采集站内数据，断网时先存到本地，恢复连接后继续上传。',
    status: 'Released',
    tags: ['Edge', 'SQLite', 'Telemetry'],
    href: 'https://github.com/SakuraObjectNotFound/onf-energy-edge',
  },
  {
    name: 'spring-boot-rag-pgvector',
    description:
      'Give the model an open-book exam. Spring Boot and Spring AI ask pgvector for the right tenant’s notes before it answers.',
    descriptionZh:
      '给模型安排一场开卷考。Spring Boot 和 Spring AI 先让 pgvector 找出当前租户的资料，再请模型作答。',
    status: 'Released',
    tags: ['Spring AI', 'pgvector', 'RAG'],
    href: 'https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector',
  },
  {
    name: 'objectnotfound · site',
    description: 'The source of this very page, the forum and a bilingual library. Follow the Astro code far enough and you’ll find an arcade.',
    descriptionZh: '你正在看的页面就住在这里。顺着 Astro 源码逛一圈，能遇见双语书架、论坛、工具箱，还有一间游戏厅。',
    status: 'Released',
    tags: ['Astro', 'Workers', 'Python', 'SQLite'],
    href: 'https://github.com/SakuraObjectNotFound/sakura-site',
  },
  {
    name: 'objectnotfound · GitHub',
    description: 'Object found. Meet the person behind the handle, browse selected writing and code, or get in touch.',
    descriptionZh: '这次 Object 找到了。顺着 GitHub 主页，能找到写这些文章的人、能跑的示例和联系我的办法。',
    status: 'Released',
    tags: ['GitHub', 'Markdown'],
    href: 'https://github.com/SakuraObjectNotFound/SakuraObjectNotFound',
  },
];
