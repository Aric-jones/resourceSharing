# 校招资源站 - 微信小程序

春招秋招校园招聘信息聚合小程序，帮助应届生快速浏览和收藏心仪职位。

## 功能

- **首页**：招聘信息卡片列表，支持按公司/岗位搜索，按行业分类和招聘类型筛选
- **详情页**：查看完整招聘信息，一键复制投递链接
- **收藏**：本地收藏感兴趣的职位，方便后续查看
- **我的**：个人中心，查看收藏数量、意见反馈、分享给同学

## 数据字段

| 字段 | 说明 |
|------|------|
| company | 公司名称 |
| position | 岗位名称 |
| category | 行业分类（互联网/金融/国企央企/外企/制造业） |
| recruitType | 招聘类型（春招/秋招/实习/补录） |
| applyLink | 投递链接 |
| deadline | 截止日期 |
| salary | 薪资范围 |
| location | 工作地点 |
| education | 学历要求 |
| remark | 备注说明 |

## 项目结构

```
├── pages/                 # 页面
│   ├── index/             # 首页 - 招聘列表
│   ├── detail/            # 详情页
│   ├── favorite/          # 收藏页
│   └── mine/              # 我的
├── components/            # 公共组件
│   ├── job-card/          # 招聘卡片
│   ├── filter-bar/        # 筛选栏
│   └── empty-state/       # 空状态
├── data/mock.js           # Mock 招聘数据
├── utils/                 # 工具函数
├── images/                # TabBar 图标
├── app.js                 # 入口
├── app.json               # 全局配置
└── app.wxss               # 全局样式 + 设计系统
```

## 使用方法

1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 克隆本仓库
3. 在开发者工具中导入项目，选择项目根目录
4. AppID 选择"测试号"或填写自己的小程序 AppID
5. 编译运行

## 技术栈

- 微信小程序原生开发（WXML + WXSS + JS）
- 本地 Mock 数据，后续可替换为云开发或自建后端
- 收藏功能基于 `wx.setStorageSync` 本地存储

## License

MIT
