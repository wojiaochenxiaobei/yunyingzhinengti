import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const NewMediaOperation = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('ranking')
  const [activePlatform, setActivePlatform] = useState('autohome')
  const [contentType, setContentType] = useState('all') // all, image, video
  const [selectedCar, setSelectedCar] = useState('all') // all, suv, sedan, mpv, ev
  const [contentTheme, setContentTheme] = useState('all') // all, evaluation, guide, tech, news
  const [timeRange, setTimeRange] = useState('30days') // 7days, 30days, 90days
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [selectedMaterials, setSelectedMaterials] = useState([])
  const [selectedContent, setSelectedContent] = useState(null)
  const [showContentDetail, setShowContentDetail] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [showTopicDetail, setShowTopicDetail] = useState(false)
  const [generatedTopics, setGeneratedTopics] = useState([])
  const [secondaryContent, setSecondaryContent] = useState(null)
  const [secondaryContentInput, setSecondaryContentInput] = useState({
    originalUrl: 'https://example.com/original-content',
    contentType: '短视频剪辑',
    targetPlatform: '抖音',
    styleRequirements: '轻松幽默，适合年轻人，突出产品亮点，加入适当的情感元素'
  })

  // 模拟热门榜单数据 - 汽车之家
  const autohomeRankings = [
    { id: 1, title: '2026款SUV销量排行榜', views: 250000, platform: '汽车之家', date: '2026-04-08', category: '销量', content: '本文详细分析了2026年Q2市场上最受欢迎的SUV车型，包括销量数据、价格区间、配置对比等信息。通过对市场趋势的分析，为消费者提供了详细的购车参考。' },
    { id: 2, title: '10万级家用车推荐', views: 180000, platform: '汽车之家', date: '2026-04-07', category: '推荐', content: '针对预算在10万左右的家庭用户，本文推荐了几款性价比高的家用车型，包括空间、油耗、安全性等方面的对比分析，帮助家庭用户做出明智的购车决策。' },
    { id: 3, title: '新能源汽车续航实测', views: 150000, platform: '汽车之家', date: '2026-04-06', category: '评测', content: '本文对市场上主流新能源汽车的续航里程进行了实测，包括不同路况、温度下的续航表现，为消费者提供了真实的续航参考数据。' },
    { id: 4, title: '二手车选购指南', views: 120000, platform: '汽车之家', date: '2026-04-05', category: '指南', content: '本文详细介绍了二手车选购的注意事项，包括车况检查、价格评估、手续办理等方面的知识，帮助消费者避免购买二手车时的陷阱。' },
    { id: 5, title: '豪华车保养费用对比', views: 100000, platform: '汽车之家', date: '2026-04-04', category: '费用', content: '本文对比了不同豪华品牌车型的保养费用，包括常规保养、大保养、零部件更换等方面的费用差异，为豪华车车主提供了详细的保养成本参考。' },
    { id: 6, title: '2026年新车上市预测', views: 90000, platform: '汽车之家', date: '2026-04-03', category: '预测', content: '本文预测了2026年下半年即将上市的新车，包括车型信息、上市时间、预计价格等，为消费者提供了未来购车的参考信息。' },
    { id: 7, title: '汽车保险选购攻略', views: 80000, platform: '汽车之家', date: '2026-04-02', category: '攻略', content: '本文详细介绍了汽车保险的选购技巧，包括险种选择、保额确定、保险公司选择等方面的知识，帮助车主购买到合适的汽车保险。' },
    { id: 8, title: '自动驾驶技术发展现状', views: 75000, platform: '汽车之家', date: '2026-04-01', category: '技术', content: '本文分析了当前自动驾驶技术的发展现状，包括不同级别的自动驾驶技术、市场应用情况、未来发展趋势等，为消费者提供了自动驾驶技术的全面了解。' },
  ]

  // 模拟热门榜单数据 - 抖音
  const douyinRankings = [
    { id: 1, title: '2026款SUV销量排行榜', views: 125000, platform: '抖音', date: '2026-04-08', category: '销量', content: '2026年最受欢迎的SUV车型大盘点，看看哪款车型销量最高，哪款最值得购买！' },
    { id: 2, title: '10万级家用车推荐', views: 98000, platform: '抖音', date: '2026-04-07', category: '推荐', content: '预算10万左右，哪些家用车最值得购买？本文为你推荐几款性价比高的车型。' },
    { id: 3, title: '新能源汽车续航实测', views: 87000, platform: '抖音', date: '2026-04-06', category: '评测', content: '新能源汽车实际续航到底有多少？本文通过实测为你揭晓答案。' },
    { id: 4, title: '二手车选购指南', views: 76000, platform: '抖音', date: '2026-04-05', category: '指南', content: '购买二手车需要注意哪些问题？本文为你详细介绍二手车选购的技巧和注意事项。' },
    { id: 5, title: '豪华车保养费用对比', views: 65000, platform: '抖音', date: '2026-04-04', category: '费用', content: '不同豪华品牌车型的保养费用差异有多大？本文为你详细对比。' },
    { id: 6, title: '2026年新车上市预测', views: 58000, platform: '抖音', date: '2026-04-03', category: '预测', content: '2026年下半年即将上市的新车有哪些？本文为你预测。' },
    { id: 7, title: '汽车保险选购攻略', views: 52000, platform: '抖音', date: '2026-04-02', category: '攻略', content: '汽车保险怎么买最划算？本文为你介绍汽车保险的选购技巧。' },
    { id: 8, title: '自动驾驶技术发展现状', views: 49000, platform: '抖音', date: '2026-04-01', category: '技术', content: '自动驾驶技术发展到什么程度了？本文为你介绍当前自动驾驶技术的发展现状。' },
  ]

  // 模拟热门榜单数据 - 小红书
  const xiaohongshuRankings = [
    { id: 1, title: '女生最爱的10款小型SUV', views: 150000, platform: '小红书', date: '2026-04-08', category: '推荐', content: '适合女生驾驶的小型SUV大盘点，颜值高、好开好停，快来看看哪款最适合你！' },
    { id: 2, title: '10万级家用车内饰对比', views: 120000, platform: '小红书', date: '2026-04-07', category: '对比', content: '10万级家用车内饰大比拼，哪款车型的内饰最精致、最实用？本文为你详细对比。' },
    { id: 3, title: '新能源汽车充电攻略', views: 100000, platform: '小红书', date: '2026-04-06', category: '攻略', content: '新能源汽车充电全攻略，包括充电方式、充电时间、充电费用等方面的知识，帮助你轻松应对充电问题。' },
    { id: 4, title: '二手车避坑指南', views: 90000, platform: '小红书', date: '2026-04-05', category: '指南', content: '购买二手车如何避坑？本文为你介绍二手车选购的常见陷阱和应对方法。' },
    { id: 5, title: '豪华车保养省钱技巧', views: 80000, platform: '小红书', date: '2026-04-04', category: '技巧', content: '豪华车保养费用高？本文为你介绍几个豪华车保养的省钱技巧，让你既省钱又能保持车辆状态。' },
    { id: 6, title: '2026年最值得期待的新车', views: 75000, platform: '小红书', date: '2026-04-03', category: '期待', content: '2026年最值得期待的新车有哪些？本文为你盘点即将上市的热门车型。' },
    { id: 7, title: '汽车保险怎么买最划算', views: 70000, platform: '小红书', date: '2026-04-02', category: '指南', content: '汽车保险怎么买最划算？本文为你介绍汽车保险的选购技巧和省钱方法。' },
    { id: 8, title: '自动驾驶体验分享', views: 65000, platform: '小红书', date: '2026-04-01', category: '体验', content: '自动驾驶技术实际体验如何？本文为你分享自动驾驶的真实体验和感受。' },
  ]

  // 模拟热门榜单数据 - 视频号
  const video号Rankings = [
    { id: 1, title: '2026款SUV深度评测', views: 100000, platform: '视频号', date: '2026-04-08', category: '评测', content: '2026款热门SUV深度评测，包括外观、内饰、动力、操控等方面的详细测试，为你提供最真实的车型评价。' },
    { id: 2, title: '10万级家用车性能测试', views: 85000, platform: '视频号', date: '2026-04-07', category: '测试', content: '10万级家用车性能大测试，包括加速、制动、操控等方面的测试数据，为你提供最客观的性能评价。' },
    { id: 3, title: '新能源汽车长途续航挑战', views: 75000, platform: '视频号', date: '2026-04-06', category: '挑战', content: '新能源汽车长途续航挑战，从北京到上海，实际续航表现如何？本文为你揭晓答案。' },
    { id: 4, title: '二手车鉴定技巧', views: 65000, platform: '视频号', date: '2026-04-05', category: '技巧', content: '二手车鉴定专家教你如何快速识别二手车的真实车况，避免购买到问题车辆。' },
    { id: 5, title: '豪华车保养全攻略', views: 60000, platform: '视频号', date: '2026-04-04', category: '攻略', content: '豪华车保养全攻略，包括保养周期、保养项目、保养费用等方面的详细信息，帮助豪华车车主做好车辆保养。' },
    { id: 6, title: '2026年新车发布会合集', views: 55000, platform: '视频号', date: '2026-04-03', category: '合集', content: '2026年各大汽车品牌新车发布会合集，带你了解最新的车型信息和技术创新。' },
    { id: 7, title: '汽车保险理赔指南', views: 50000, platform: '视频号', date: '2026-04-02', category: '指南', content: '汽车保险理赔全指南，包括理赔流程、理赔材料、理赔技巧等方面的详细信息，帮助你顺利完成保险理赔。' },
    { id: 8, title: '自动驾驶技术解析', views: 45000, platform: '视频号', date: '2026-04-01', category: '解析', content: '自动驾驶技术深度解析，包括技术原理、发展阶段、应用场景等方面的详细介绍，帮助你全面了解自动驾驶技术。' },
  ]

  // 模拟热门榜单数据 - 公众号
  const gongzhonghaoRankings = [
    { id: 1, title: '2026年Q2汽车市场分析报告', views: 90000, platform: '公众号', date: '2026-04-08', category: '分析', content: '2026年Q2汽车市场分析报告，包括市场销量、价格趋势、消费者偏好等方面的详细分析，为你提供汽车市场的全面洞察。' },
    { id: 2, title: '10万级家用车选购完全指南', views: 80000, platform: '公众号', date: '2026-04-07', category: '指南', content: '10万级家用车选购完全指南，包括车型推荐、选购技巧、注意事项等方面的详细信息，帮助你做出明智的购车决策。' },
    { id: 3, title: '新能源汽车发展趋势分析', views: 70000, platform: '公众号', date: '2026-04-06', category: '分析', content: '新能源汽车发展趋势分析，包括技术发展、市场前景、政策支持等方面的详细分析，为你提供新能源汽车的未来展望。' },
    { id: 4, title: '二手车市场价格走势分析', views: 60000, platform: '公众号', date: '2026-04-05', category: '分析', content: '二手车市场价格走势分析，包括不同车型、不同年份的价格变化趋势，帮助你了解二手车市场的价格规律。' },
    { id: 5, title: '豪华车保养成本分析', views: 55000, platform: '公众号', date: '2026-04-04', category: '分析', content: '豪华车保养成本分析，包括不同品牌、不同车型的保养费用差异，帮助豪华车车主做好保养预算。' },
    { id: 6, title: '2026年新车上市规划', views: 50000, platform: '公众号', date: '2026-04-03', category: '规划', content: '2026年新车上市规划，包括各大品牌的新车上市计划、车型信息、预计价格等，为你提供未来购车的参考信息。' },
    { id: 7, title: '汽车保险投保指南', views: 45000, platform: '公众号', date: '2026-04-02', category: '指南', content: '汽车保险投保指南，包括险种选择、保额确定、保险公司选择等方面的详细信息，帮助你购买到合适的汽车保险。' },
    { id: 8, title: '自动驾驶技术发展前景', views: 40000, platform: '公众号', date: '2026-04-01', category: '前景', content: '自动驾驶技术发展前景分析，包括技术发展趋势、市场应用前景、面临的挑战等，为你提供自动驾驶技术的未来展望。' },
  ]

  // 模拟素材库数据
  const materialLibrary = [
    { id: 1, name: '汽车之家logo', type: 'image', size: '2MB', date: '2026-04-01' },
    { id: 2, name: 'SUV车型展示', type: 'video', size: '15MB', date: '2026-04-02' },
    { id: 3, name: '汽车内饰细节', type: 'image', size: '3MB', date: '2026-04-03' },
    { id: 4, name: '发动机音效', type: 'audio', size: '1MB', date: '2026-04-04' },
    { id: 5, name: '汽车行驶视频', type: 'video', size: '20MB', date: '2026-04-05' },
    { id: 6, name: '新能源汽车充电', type: 'video', size: '12MB', date: '2026-04-06' },
    { id: 7, name: '汽车仪表盘', type: 'image', size: '1.5MB', date: '2026-04-07' },
    { id: 8, name: '汽车喇叭音效', type: 'audio', size: '0.5MB', date: '2026-04-08' },
    { id: 9, name: '汽车外观设计', type: 'image', size: '4MB', date: '2026-04-09' },
  ]

  // 模拟视频解析结果
  const videoAnalysis = {
    title: '2026北京车展新车发布会',
    duration: '15:30',
    segments: [
      { id: 1, title: '开场介绍', start: '00:00', end: '01:30', description: '主持人介绍本次发布会的主要内容和嘉宾' },
      { id: 2, title: '新车外观展示', start: '01:30', end: '05:45', description: '展示新车的外观设计和主要特点' },
      { id: 3, title: '内饰功能介绍', start: '05:45', end: '09:20', description: '详细介绍新车的内饰设计和智能功能' },
      { id: 4, title: '动力性能参数', start: '09:20', end: '12:15', description: '公布新车的动力系统和性能参数' },
      { id: 5, title: '价格公布', start: '12:15', end: '15:30', description: '公布新车的官方指导价格和上市时间' },
    ],
    extractedImages: 25,
    subtitle: '已生成完整字幕',
    keywords: ['新车发布', '北京车展', 'SUV', '新能源', '智能驾驶'],
    sentiment: '积极',
    audienceEngagement: '高'
  }

  // 模拟爆款选题结果
  const hotTopics = [
    {
      id: 1,
      title: '2026年Q2最值得购买的5款SUV',
      platform: '抖音',
      potential: '95%',
      tags: ['SUV', '购车推荐', '性价比'],
      estimatedViews: '150,000+',
      contentPreview: '随着2026年Q2的到来，市场上涌现了许多值得关注的SUV车型。本文将为您推荐5款最值得购买的SUV，从价格、性能、配置等多个维度进行分析...',
      fullContent: '随着2026年Q2的到来，市场上涌现了许多值得关注的SUV车型。本文将为您推荐5款最值得购买的SUV，从价格、性能、配置等多个维度进行分析。\n\n1. 丰田RAV4 - 经典家用SUV，空间大、油耗低\n2. 本田CR-V - 动力强劲，操控性好\n3. 大众途观L - 德系品质，做工精细\n4. 日产奇骏 - 舒适性好，适合家庭使用\n5. 比亚迪宋PLUS DM-i - 新能源SUV，省油环保',
      keywords: ['SUV', '购车', '推荐'],
      targetAudience: '25-45岁家庭用户',
      contentType: '短视频',
      suggestedDuration: '3-5分钟'
    },
    {
      id: 2,
      title: '10万级家用车选购指南',
      platform: '小红书',
      potential: '92%',
      tags: ['家用车', '购车指南', '性价比'],
      estimatedViews: '120,000+',
      contentPreview: '对于许多家庭来说，10万级别的家用车是一个不错的选择。本文将为您提供详细的选购指南，帮助您找到最适合自己家庭的车型...',
      fullContent: '对于许多家庭来说，10万级别的家用车是一个不错的选择。本文将为您提供详细的选购指南，帮助您找到最适合自己家庭的车型。\n\n选购要点：\n1. 空间大小 - 根据家庭成员数量选择\n2. 油耗表现 - 考虑日常使用成本\n3. 安全配置 - 安全气囊、ESP等\n4. 品牌口碑 - 选择口碑好的品牌\n5. 售后服务 - 考虑维修保养便利性',
      keywords: ['家用车', '10万', '选购'],
      targetAudience: '年轻家庭',
      contentType: '图文笔记',
      suggestedDuration: '5-8分钟阅读'
    },
    {
      id: 3,
      title: '新能源汽车续航实测对比',
      platform: '视频号',
      potential: '88%',
      tags: ['新能源', '续航', '实测'],
      estimatedViews: '95,000+',
      contentPreview: '新能源汽车的续航里程一直是消费者关注的焦点。本文将对市场上主流新能源汽车的续航里程进行实测对比，为您提供真实的数据参考...',
      fullContent: '新能源汽车的续航里程一直是消费者关注的焦点。本文将对市场上主流新能源汽车的续航里程进行实测对比，为您提供真实的数据参考。\n\n测试车型：\n1. 特斯拉Model 3 - 官方续航468km，实测420km\n2. 比亚迪汉EV - 官方续航605km，实测550km\n3. 小鹏P7 - 官方续航706km，实测620km\n4. 蔚来ES6 - 官方续航610km，实测540km',
      keywords: ['新能源', '续航', '实测'],
      targetAudience: '新能源车主及潜在买家',
      contentType: '长视频',
      suggestedDuration: '8-12分钟'
    },
    {
      id: 4,
      title: '二手车选购避坑指南',
      platform: '抖音',
      potential: '90%',
      tags: ['二手车', '避坑', '选购指南'],
      estimatedViews: '110,000+',
      contentPreview: '购买二手车需要注意很多细节，稍不注意就可能掉进陷阱。本文将为您提供详细的二手车选购避坑指南，帮助您买到心仪的二手车...',
      fullContent: '购买二手车需要注意很多细节，稍不注意就可能掉进陷阱。本文将为您提供详细的二手车选购避坑指南，帮助您买到心仪的二手车。\n\n避坑要点：\n1. 检查车辆手续是否齐全\n2. 查看车辆维修记录\n3. 检测车辆是否有事故痕迹\n4. 试驾感受车辆性能\n5. 请专业人士陪同看车',
      keywords: ['二手车', '避坑', '选购'],
      targetAudience: '二手车买家',
      contentType: '短视频',
      suggestedDuration: '4-6分钟'
    },
    {
      id: 5,
      title: '汽车保养费用对比分析',
      platform: '公众号',
      potential: '85%',
      tags: ['汽车保养', '费用', '对比'],
      estimatedViews: '80,000+',
      contentPreview: '不同品牌和车型的汽车保养费用差异很大。本文将对市场上主流车型的保养费用进行对比分析，帮助您了解汽车保养的真实成本...',
      fullContent: '不同品牌和车型的汽车保养费用差异很大。本文将对市场上主流车型的保养费用进行对比分析，帮助您了解汽车保养的真实成本。\n\n保养费用对比（以5万公里为例）：\n1. 丰田卡罗拉 - 约3000元\n2. 本田思域 - 约3500元\n3. 大众朗逸 - 约4000元\n4. 宝马3系 - 约8000元\n5. 奔驰C级 - 约9000元',
      keywords: ['保养', '费用', '对比'],
      targetAudience: '车主',
      contentType: '长图文',
      suggestedDuration: '10-15分钟阅读'
    },
  ]

  // 模拟二创内容结果 - 根据不同平台生成不同风格
  const generateSecondaryContent = () => {
    const platform = secondaryContentInput.targetPlatform
    const contentType = secondaryContentInput.contentType
    
    // 根据不同平台生成不同风格的内容
    const getPlatformStyle = () => {
      switch (platform) {
        case '抖音':
          return {
            title: '🎬 2026款SUV选购指南 | 看完这篇不踩坑！',
            style: '轻松搞笑、节奏快、口语化',
            hashtags: '#汽车 #SUV #购车指南 #2026新车 #抖音汽车',
            content: `🚗 家人们！今天给大家带来2026年最值得买的SUV！

😎 第一辆：丰田RAV4
空间大、油耗低，家用首选！
💰 价格：17-25万

🔥 第二辆：本田CR-V
动力强、保值率高！
💰 价格：18-27万

✨ 第三辆：比亚迪宋PLUS DM-i
新能源、省油、配置高！
💰 价格：15-21万

💡 购车小贴士：
✅ 先看预算
✅ 再看需求
✅ 最后试驾

👇 评论区告诉我你最喜欢哪一款？`,
            images: [
              { id: 1, type: 'cover', description: '视频封面：三款SUV对比图' },
              { id: 2, type: 'detail', description: '丰田RAV4外观展示' },
              { id: 3, type: 'detail', description: '本田CR-V内饰细节' },
              { id: 4, type: 'detail', description: '比亚迪宋PLUS DM-i充电场景' }
            ]
          }
        case '小红书':
          return {
            title: '✨ 2026年最值得买的5款SUV | 女生购车指南',
            style: '精致图文、emoji丰富、实用性强',
            hashtags: '#汽车 #SUV #女生买车 #购车攻略 #汽车分享',
            content: `🌸 姐妹们！今天分享2026年最值得买的SUV

📍 适合女生的SUV推荐：

🚗 ① 丰田RAV4
✨ 优点：空间大、油耗低、保值率高
💰 价格：17-25万
🎯 适合：家庭用车

🚗 ② 本田CR-V  
✨ 优点：动力强、操控好、口碑佳
💰 价格：18-27万
🎯 适合：年轻家庭

🚗 ③ 比亚迪宋PLUS DM-i
✨ 优点：新能源、省油、配置丰富
💰 价格：15-21万
🎯 适合：城市通勤

💡 购车建议：
1️⃣ 确定预算范围
2️⃣ 明确用车需求
3️⃣ 多对比试驾
4️⃣ 关注优惠政策

❤️ 记得点赞收藏哦！`,
            images: [
              { id: 1, type: 'cover', description: '精美封面：粉色主题SUV展示' },
              { id: 2, type: 'detail', description: '车内空间展示' },
              { id: 3, type: 'detail', description: '仪表盘细节' },
              { id: 4, type: 'detail', description: '后备箱空间' },
              { id: 5, type: 'detail', description: '价格对比表' }
            ]
          }
        case '公众号':
          return {
            title: '2026年SUV市场深度分析：这5款车型最值得购买',
            style: '专业分析、数据详实、逻辑清晰',
            hashtags: '#汽车市场 #SUV选购 #行业分析',
            content: `## 一、2026年SUV市场概况

2026年第一季度，SUV市场继续保持增长态势。根据最新数据显示，SUV销量占乘用车总销量的45.2%，同比增长8.3%。

## 二、热门车型深度解析

### 1. 丰田RAV4
**市场定位：** 紧凑型SUV
**核心优势：**
- 空间大：轴距2690mm，后排空间充裕
- 油耗低：混动版百公里油耗仅4.7L
- 保值率高：三年保值率68%

**价格区间：** 17.58-25.08万元

### 2. 本田CR-V
**市场定位：** 紧凑型SUV
**核心优势：**
- 动力强：1.5T发动机，193马力
- 操控好：底盘调校出色
- 口碑佳：用户满意度95%

**价格区间：** 18.59-27.68万元

### 3. 比亚迪宋PLUS DM-i
**市场定位：** 新能源SUV
**核心优势：**
- 省油：亏电油耗4.4L/100km
- 配置高：L2级自动驾驶、全景天窗
- 政策优势：免购置税、不限行

**价格区间：** 15.48-21.88万元

## 三、购车建议

1. **明确需求**：根据家庭人数、用车场景选择
2. **预算规划**：考虑购车成本+使用成本
3. **试驾体验**：亲自感受车辆性能
4. **政策关注**：新能源补贴、购置税优惠

## 四、总结

2026年SUV市场竞争激烈，消费者选择更加多元化。建议根据实际需求，综合考虑品牌、性能、价格等因素，选择最适合自己的车型。`,
            images: [
              { id: 1, type: 'cover', description: '文章封面：2026 SUV市场报告' },
              { id: 2, type: 'chart', description: '销量趋势图表' },
              { id: 3, type: 'comparison', description: '车型参数对比表' },
              { id: 4, type: 'data', description: '价格走势分析图' }
            ]
          }
        case '视频号':
          return {
            title: '深度解析：2026款SUV选购全攻略',
            style: '深度解析、专业权威、内容详实',
            hashtags: '#汽车评测 #SUV选购 #深度解析',
            content: `📺 各位观众好，欢迎来到本期汽车深度解析。

🎯 本期主题：2026年SUV选购全攻略

📊 市场背景：
2026年SUV市场呈现三大趋势：
1. 新能源化加速
2. 智能化升级
3. 个性化需求增长

🔍 重点车型解析：

🚗 丰田RAV4
作为紧凑型SUV的标杆车型，RAV4凭借出色的空间表现和可靠性，连续多年位居销量榜首。
核心卖点：TNGA架构、混动技术、安全配置

🚗 本田CR-V
CR-V在动力和操控方面表现出色，1.5T发动机动力充沛，CVT变速箱平顺省油。
核心卖点：地球梦发动机、魔术座椅、Honda SENSING

🚗 比亚迪宋PLUS DM-i
作为新能源SUV的代表，宋PLUS DM-i在省油和续航方面表现优异。
核心卖点：DM-i超级混动、刀片电池、DiLink系统

💡 选购建议：
- 注重品牌：选择丰田、本田等合资品牌
- 注重性价比：选择比亚迪等自主品牌
- 注重新能源：关注插电混动和纯电动车型

📌 总结：
2026年SUV选择更加丰富，建议根据实际需求，综合考虑品牌、性能、价格等因素。`,
            images: [
              { id: 1, type: 'cover', description: '视频封面：专业评测风格' },
              { id: 2, type: 'detail', description: '三车对比图' },
              { id: 3, type: 'detail', description: '技术解析图' },
              { id: 4, type: 'detail', description: '实测数据图' }
            ]
          }
        default:
          return {
            title: '2026款SUV选购指南',
            style: '通用风格',
            hashtags: '#汽车 #SUV',
            content: '通用内容...',
            images: []
          }
      }
    }
    
    const platformContent = getPlatformStyle()
    
    return {
      title: platformContent.title,
      content: platformContent.content,
      platform: platform,
      contentType: contentType,
      style: platformContent.style,
      hashtags: platformContent.hashtags,
      wordCount: platformContent.content.length,
      estimatedViews: platform === '抖音' ? '150,000+' : platform === '小红书' ? '80,000+' : platform === '公众号' ? '50,000+' : '100,000+',
      status: '生成完成',
      generatedAt: new Date().toLocaleString(),
      images: platformContent.images
    }
  }

  // 获取当前平台的榜单数据
  const getCurrentRankings = () => {
    let rankings
    switch (activePlatform) {
      case 'autohome':
        rankings = autohomeRankings
        break
      case 'douyin':
        rankings = douyinRankings
        break
      case 'xiaohongshu':
        rankings = xiaohongshuRankings
        break
      case 'video号':
        rankings = video号Rankings
        break
      case 'gongzhonghao':
        rankings = gongzhonghaoRankings
        break
      default:
        rankings = autohomeRankings
    }

    // 内容类型筛选
    if (contentType === 'image') {
      rankings = rankings.filter(item => {
        const imageKeywords = ['图片', '图文', '照片', '截图', '内饰', '外观']
        return imageKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
      })
    } else if (contentType === 'video') {
      rankings = rankings.filter(item => {
        const videoKeywords = ['视频', '评测', '实测', '试驾', '展示', '解析']
        return videoKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
      })
    }

    // 车系筛选
    if (selectedCar !== 'all') {
      rankings = rankings.filter(item => {
        if (selectedCar === 'suv') {
          const suvKeywords = ['SUV', 'suv', '运动型多用途车']
          return suvKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
        } else if (selectedCar === 'sedan') {
          const sedanKeywords = ['轿车', 'sedan', '三厢']
          return sedanKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
        } else if (selectedCar === 'mpv') {
          const mpvKeywords = ['MPV', 'mpv', '商务车', '多用途车']
          return mpvKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
        } else if (selectedCar === 'ev') {
          const evKeywords = ['新能源', '电动车', 'EV', '纯电动', '混动']
          return evKeywords.some(keyword => item.title.includes(keyword) || item.content.includes(keyword))
        }
        return true
      })
    }

    return rankings
  }

  // 查看内容详情
  const viewContent = (content) => {
    setSelectedContent(content)
    setShowContentDetail(true)
  }

  // 一键二创
  const createSecondaryContentFromRanking = (content) => {
    // 切换到一键二创标签
    setActiveTab('secondary')
    // 预填内容
    setSecondaryContentInput(prev => ({
      ...prev,
      originalUrl: `https://example.com/${content.title.replace(/\s+/g, '-').toLowerCase()}`,
      styleRequirements: `基于${content.platform}上的热门内容《${content.title}》，${content.platform === '抖音' ? '制作轻松搞笑的短视频' : content.platform === '小红书' ? '制作精致的图文笔记' : content.platform === '视频号' ? '制作深度解析的长视频' : '撰写专业分析的文章'}`
    }))
  }

  // 查看选题详情
  const viewTopicDetail = (topic) => {
    setSelectedTopic(topic)
    setShowTopicDetail(true)
  }

  // 一键创作
  const createContentFromTopic = (topic) => {
    // 切换到一键二创标签
    setActiveTab('secondary')
    setShowTopicDetail(false)
    // 预填内容
    setSecondaryContentInput(prev => ({
      ...prev,
      originalUrl: `https://example.com/${topic.title.replace(/\s+/g, '-').toLowerCase()}`,
      contentType: topic.contentType,
      targetPlatform: topic.platform,
      styleRequirements: `基于爆款选题《${topic.title}》，${topic.platform === '抖音' ? '制作轻松搞笑的短视频' : topic.platform === '小红书' ? '制作精致的图文笔记' : topic.platform === '视频号' ? '制作深度解析的长视频' : '撰写专业分析的文章'}`
    }))
  }

  // 生成爆款选题
  const generateHotTopic = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      // 模拟生成新的选题
      const newTopics = [
        {
          id: Date.now(),
          title: '2026年最值得期待的10款新车',
          platform: '抖音',
          potential: '93%',
          tags: ['新车', '期待', '2026'],
          estimatedViews: '180,000+',
          contentPreview: '2026年汽车市场将迎来多款重磅新车，本文为您盘点最值得期待的10款车型...',
          fullContent: '2026年汽车市场将迎来多款重磅新车，本文为您盘点最值得期待的10款车型。\n\n1. 新款特斯拉Model Y\n2. 比亚迪海豹\n3. 蔚来ET5\n4. 小鹏G9\n5. 理想L9\n6. 问界M9\n7. 极氪001\n8. 智己L7\n9. 阿维塔11\n10. 岚图梦想家',
          keywords: ['新车', '2026', '期待'],
          targetAudience: '汽车爱好者',
          contentType: '短视频',
          suggestedDuration: '5-7分钟'
        },
        {
          id: Date.now() + 1,
          title: '汽车保险选购全攻略',
          platform: '小红书',
          potential: '89%',
          tags: ['保险', '攻略', '省钱'],
          estimatedViews: '100,000+',
          contentPreview: '汽车保险怎么买最划算？本文为您提供详细的选购攻略，帮助您省钱又省心...',
          fullContent: '汽车保险怎么买最划算？本文为您提供详细的选购攻略，帮助您省钱又省心。\n\n必买险种：\n1. 交强险 - 法律规定必须购买\n2. 第三者责任险 - 建议保额200万以上\n3. 车损险 - 保护自身车辆\n4. 不计免赔险 - 减少自付比例\n\n可选险种：\n1. 盗抢险\n2. 玻璃单独破碎险\n3. 自燃险\n4. 涉水险',
          keywords: ['保险', '攻略', '省钱'],
          targetAudience: '车主',
          contentType: '图文笔记',
          suggestedDuration: '8-10分钟阅读'
        }
      ]
      setGeneratedTopics([...generatedTopics, ...newTopics])
    }, 2000)
  }

  // 一键二创
  const createSecondaryContent = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      // 生成二创内容
      const result = generateSecondaryContent()
      setSecondaryContent(result)
    }, 2000)
  }

  // 解析长视频
  const analyzeVideo = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setSelectedVideo(videoAnalysis)
    }, 3000)
  }

  // 选择素材
  const toggleMaterial = (materialId) => {
    setSelectedMaterials(prev => {
      if (prev.includes(materialId)) {
        return prev.filter(id => id !== materialId)
      } else {
        return [...prev, materialId]
      }
    })
  }

  // 重置二创表单
  const resetSecondaryForm = () => {
    setSecondaryContentInput({
      originalUrl: 'https://example.com/original-content',
      contentType: '短视频剪辑',
      targetPlatform: '抖音',
      styleRequirements: '轻松幽默，适合年轻人，突出产品亮点，加入适当的情感元素'
    })
    setSecondaryContent(null)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm border-b px-4 sm:px-6 py-3 flex items-center justify-between z-20">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-primary transition"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <div className="flex items-center space-x-2 border-l pl-4 border-gray-200">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg flex items-center justify-center text-sm">
              <i className="fa-solid fa-hashtag"></i>
            </div>
            <span className="font-bold text-gray-800 text-lg">
              新媒体运营Agent 
              <span className="text-[10px] font-normal bg-green-100 text-green-600 px-1.5 py-0.5 rounded ml-2 align-top">在线</span>
            </span>
          </div>
          {/* AIGC提效平台标题和slogan - 移动到新媒体运营Agent右侧 */}
          <div className="text-left hidden sm:block border-l pl-4 border-gray-200">
            <h1 className="text-lg font-bold text-gray-900">AIGC提效平台</h1>
            <p className="text-xs text-gray-500">聚焦热点获取、内容生成及全流程智能自动化</p>
          </div>
        </div>
        <div className="flex space-x-4 items-center">
          <button className="text-sm font-medium text-gray-600 hover:text-gray-800 transition">
            <i className="fa-solid fa-question-circle mr-1"></i>使用帮助
          </button>
          <button className="text-sm font-medium text-gray-600 hover:text-gray-800 transition">
            <i className="fa-solid fa-cog mr-1"></i>设置
          </button>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* 一级菜单导航 - 放在最顶端横线下方 */}
        <div className="mb-6">
          <nav className="flex flex-wrap gap-2">
            <button 
              onClick={() => setActiveTab('ranking')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition flex items-center space-x-2 ${activeTab === 'ranking' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-purple-300'}`}
            >
              <i className="fa-solid fa-fire"></i>
              <span>热门榜单</span>
            </button>
            <button 
              onClick={() => setActiveTab('topic')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition flex items-center space-x-2 ${activeTab === 'topic' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-purple-300'}`}
            >
              <i className="fa-solid fa-lightbulb"></i>
              <span>爆款选题</span>
            </button>
            <button 
              onClick={() => setActiveTab('secondary')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition flex items-center space-x-2 ${activeTab === 'secondary' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-purple-300'}`}
            >
              <i className="fa-solid fa-magic"></i>
              <span>一键二创</span>
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition flex items-center space-x-2 ${activeTab === 'analytics' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-purple-300'}`}
            >
              <i className="fa-solid fa-chart-line"></i>
              <span>数据复盘</span>
            </button>
            <button 
              onClick={() => setActiveTab('channels')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition flex items-center space-x-2 ${activeTab === 'channels' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-purple-300'}`}
            >
              <i className="fa-solid fa-sitemap"></i>
              <span>渠道管理</span>
            </button>
          </nav>
        </div>

        {/* 热门榜单功能 */}
        {activeTab === 'ranking' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">热门内容榜单</h2>
            <div className="space-y-4">
              {/* 平台选择 */}
              <div className="flex space-x-4 mb-4 overflow-x-auto pb-2">
                <button 
                  onClick={() => setActivePlatform('autohome')}
                  className={`px-4 py-2 ${activePlatform === 'autohome' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'} rounded-md text-sm font-medium hover:bg-gray-200 whitespace-nowrap`}
                >
                  汽车之家
                </button>
                <button 
                  onClick={() => setActivePlatform('douyin')}
                  className={`px-4 py-2 ${activePlatform === 'douyin' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'} rounded-md text-sm font-medium hover:bg-gray-200 whitespace-nowrap`}
                >
                  抖音
                </button>
                <button 
                  onClick={() => setActivePlatform('xiaohongshu')}
                  className={`px-4 py-2 ${activePlatform === 'xiaohongshu' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'} rounded-md text-sm font-medium hover:bg-gray-200 whitespace-nowrap`}
                >
                  小红书
                </button>
                <button 
                  onClick={() => setActivePlatform('video号')}
                  className={`px-4 py-2 ${activePlatform === 'video号' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'} rounded-md text-sm font-medium hover:bg-gray-200 whitespace-nowrap`}
                >
                  视频号
                </button>
                <button 
                  onClick={() => setActivePlatform('gongzhonghao')}
                  className={`px-4 py-2 ${activePlatform === 'gongzhonghao' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'} rounded-md text-sm font-medium hover:bg-gray-200 whitespace-nowrap`}
                >
                  公众号
                </button>
              </div>

              {/* 二级分类和维度标签筛选 */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 第一行 */}
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700 w-20">内容类型：</span>
                    <div className="flex space-x-2 flex-1">
                      <button 
                        onClick={() => setContentType('all')}
                        className={`px-3 py-1 ${contentType === 'all' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        全部
                      </button>
                      <button 
                        onClick={() => setContentType('image')}
                        className={`px-3 py-1 ${contentType === 'image' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        图文
                      </button>
                      <button 
                        onClick={() => setContentType('video')}
                        className={`px-3 py-1 ${contentType === 'video' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        视频
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700 w-20">车类型：</span>
                    <div className="flex space-x-2 flex-1">
                      <button 
                        onClick={() => setSelectedCar('all')}
                        className={`px-3 py-1 ${selectedCar === 'all' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        全部
                      </button>
                      <button 
                        onClick={() => setSelectedCar('suv')}
                        className={`px-3 py-1 ${selectedCar === 'suv' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        SUV
                      </button>
                      <button 
                        onClick={() => setSelectedCar('sedan')}
                        className={`px-3 py-1 ${selectedCar === 'sedan' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        轿车
                      </button>
                      <button 
                        onClick={() => setSelectedCar('mpv')}
                        className={`px-3 py-1 ${selectedCar === 'mpv' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        MPV
                      </button>
                      <button 
                        onClick={() => setSelectedCar('ev')}
                        className={`px-3 py-1 ${selectedCar === 'ev' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        新能源
                      </button>
                    </div>
                  </div>

                  {/* 第二行 */}
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700 w-20">内容主题：</span>
                    <div className="flex space-x-2 flex-1">
                      <button 
                        onClick={() => setContentTheme('all')}
                        className={`px-3 py-1 ${contentTheme === 'all' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        全部
                      </button>
                      <button 
                        onClick={() => setContentTheme('evaluation')}
                        className={`px-3 py-1 ${contentTheme === 'evaluation' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        测评
                      </button>
                      <button 
                        onClick={() => setContentTheme('guide')}
                        className={`px-3 py-1 ${contentTheme === 'guide' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        导购
                      </button>
                      <button 
                        onClick={() => setContentTheme('tech')}
                        className={`px-3 py-1 ${contentTheme === 'tech' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        技术
                      </button>
                      <button 
                        onClick={() => setContentTheme('news')}
                        className={`px-3 py-1 ${contentTheme === 'news' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        资讯
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700 w-20">时间范围：</span>
                    <div className="flex space-x-2 flex-1">
                      <button 
                        onClick={() => setTimeRange('7days')}
                        className={`px-3 py-1 ${timeRange === '7days' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        近7天
                      </button>
                      <button 
                        onClick={() => setTimeRange('30days')}
                        className={`px-3 py-1 ${timeRange === '30days' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        近30天
                      </button>
                      <button 
                        onClick={() => setTimeRange('90days')}
                        className={`px-3 py-1 ${timeRange === '90days' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200'} rounded-md text-xs font-medium hover:bg-gray-50`}
                      >
                        近90天
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        排名
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        标题
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        浏览量
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        分类
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        发布日期
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {getCurrentRankings().map((item, index) => (
                      <tr key={item.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{index + 1}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{item.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{item.views.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{item.date}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button 
                            onClick={() => viewContent(item)}
                            className="text-purple-600 hover:text-purple-900 mr-3 transition"
                          >
                            <i className="fa-solid fa-eye mr-1"></i>查看
                          </button>
                          <button 
                            onClick={() => createSecondaryContentFromRanking(item)}
                            className="text-green-600 hover:text-green-900 transition"
                          >
                            <i className="fa-solid fa-copy mr-1"></i>二创
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 内容详情弹窗 */}
        {showContentDetail && selectedContent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">内容详情</h3>
                <button 
                  onClick={() => setShowContentDetail(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <i className="fa-solid fa-times text-xl"></i>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{selectedContent.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {selectedContent.platform}
                  </span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                    {selectedContent.category}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">
                    {selectedContent.date}
                  </span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                    浏览量: {selectedContent.views.toLocaleString()}
                  </span>
                </div>
                <div className="border-t pt-4">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">内容摘要</h5>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {selectedContent.content}
                  </p>
                </div>
                <div className="border-t pt-4 flex justify-end space-x-2">
                  <button 
                    onClick={() => setShowContentDetail(false)}
                    className="px-4 py-2 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200 transition"
                  >
                    关闭
                  </button>
                  <button 
                    onClick={() => {
                      setShowContentDetail(false)
                      createSecondaryContentFromRanking(selectedContent)
                    }}
                    className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 transition"
                  >
                    一键二创
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 爆款选题功能 */}
        {activeTab === 'topic' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">爆款选题生成</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">选题类型</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>汽车销量分析</option>
                  <option>车型对比评测</option>
                  <option>购车指南</option>
                  <option>汽车保养知识</option>
                  <option>新能源汽车</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目标平台</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">抖音</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">小红书</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">视频号</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">公众号</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">参考数据</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">价格数据</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">口碑数据</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">销量数据</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">热点话题</span>
                  </label>
                </div>
              </div>
              
              <button 
                onClick={generateHotTopic}
                className="w-full bg-purple-600 text-white py-3 rounded-md font-medium hover:bg-purple-700 transition flex items-center justify-center"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                    生成中...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-lightbulb mr-2"></i>
                    生成爆款选题
                  </>
                )}
              </button>
              
              {/* 生成结果 */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">生成结果</h3>
                <div className="space-y-4">
                  {[...hotTopics, ...generatedTopics].map(topic => (
                    <div key={topic.id} className="bg-gray-50 border border-gray-200 rounded-md p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium text-gray-900">{topic.title}</div>
                        <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {topic.platform}爆款潜力{topic.potential}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {topic.tags.map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-800 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {topic.contentPreview}
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-gray-500">预估浏览量: {topic.estimatedViews}</div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => viewTopicDetail(topic)}
                            className="text-purple-600 hover:text-purple-900 text-sm"
                          >
                            <i className="fa-solid fa-eye mr-1"></i>查看详情
                          </button>
                          <button 
                            onClick={() => createContentFromTopic(topic)}
                            className="text-green-600 hover:text-green-900 text-sm"
                          >
                            <i className="fa-solid fa-magic mr-1"></i>一键创作
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 选题详情弹窗 */}
        {showTopicDetail && selectedTopic && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">选题详情</h3>
                <button 
                  onClick={() => setShowTopicDetail(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <i className="fa-solid fa-times text-xl"></i>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{selectedTopic.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {selectedTopic.platform}
                  </span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                    爆款潜力{selectedTopic.potential}
                  </span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                    预估浏览量: {selectedTopic.estimatedViews}
                  </span>
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
                    {selectedTopic.contentType}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedTopic.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="border-t pt-4">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">内容大纲</h5>
                  <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                    {selectedTopic.fullContent}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t pt-4">
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-1">目标受众</h5>
                    <p className="text-sm text-gray-600">{selectedTopic.targetAudience}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-1">建议时长</h5>
                    <p className="text-sm text-gray-600">{selectedTopic.suggestedDuration}</p>
                  </div>
                </div>
                <div className="border-t pt-4 flex justify-end space-x-2">
                  <button 
                    onClick={() => setShowTopicDetail(false)}
                    className="px-4 py-2 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200 transition"
                  >
                    关闭
                  </button>
                  <button 
                    onClick={() => createContentFromTopic(selectedTopic)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 transition"
                  >
                    <i className="fa-solid fa-magic mr-1"></i>一键创作
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 一键二创功能 */}
        {activeTab === 'secondary' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">一键二创</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">原内容链接</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="请输入原内容链接"
                  value={secondaryContentInput.originalUrl}
                  onChange={(e) => setSecondaryContentInput(prev => ({ ...prev, originalUrl: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">二创类型</label>
                <select 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={secondaryContentInput.contentType}
                  onChange={(e) => setSecondaryContentInput(prev => ({ ...prev, contentType: e.target.value }))}
                >
                  <option>短视频剪辑</option>
                  <option>图文重构</option>
                  <option>观点解读</option>
                  <option>对比分析</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目标平台</label>
                <select 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={secondaryContentInput.targetPlatform}
                  onChange={(e) => setSecondaryContentInput(prev => ({ ...prev, targetPlatform: e.target.value }))}
                >
                  <option>抖音</option>
                  <option>小红书</option>
                  <option>视频号</option>
                  <option>公众号</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">风格要求</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="请描述二创内容的风格要求"
                  value={secondaryContentInput.styleRequirements}
                  onChange={(e) => setSecondaryContentInput(prev => ({ ...prev, styleRequirements: e.target.value }))}
                ></textarea>
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={resetSecondaryForm}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-md font-medium hover:bg-gray-200 transition flex items-center justify-center"
                >
                  <i className="fa-solid fa-refresh mr-2"></i>
                  重置
                </button>
                <button 
                  onClick={createSecondaryContent}
                  className="flex-1 bg-purple-600 text-white py-3 rounded-md font-medium hover:bg-purple-700 transition flex items-center justify-center"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                      生成中...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-magic mr-2"></i>
                      一键生成二创内容
                    </>
                  )}
                </button>
              </div>
              
              {/* 二创结果 */}
              {secondaryContent && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">二创结果</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    {/* 标题和标签 */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="font-medium text-gray-900 text-lg">{secondaryContent.title}</div>
                      <div className="flex space-x-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                          {secondaryContent.platform}
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                          {secondaryContent.status}
                        </span>
                      </div>
                    </div>

                    {/* 风格标签 */}
                    <div className="mb-4">
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                        风格：{secondaryContent.style}
                      </span>
                    </div>

                    {/* 内容预览 */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">内容预览</h4>
                      <div className="bg-white border border-gray-100 rounded p-4">
                        <pre className="text-sm text-gray-600 whitespace-pre-wrap">{secondaryContent.content}</pre>
                      </div>
                    </div>

                    {/* 话题标签 */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">话题标签</h4>
                      <div className="flex flex-wrap gap-2">
                        {secondaryContent.hashtags.split(' ').map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 生成图片 */}
                    {secondaryContent.images && secondaryContent.images.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">生成图片 ({secondaryContent.images.length}张)</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {secondaryContent.images.map((image) => (
                            <div key={image.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                              <div className="aspect-video bg-gray-200 flex items-center justify-center">
                                {image.type === 'cover' && <i className="fa-solid fa-image text-3xl text-blue-400"></i>}
                                {image.type === 'detail' && <i className="fa-solid fa-camera text-3xl text-green-400"></i>}
                                {image.type === 'chart' && <i className="fa-solid fa-chart-bar text-3xl text-orange-400"></i>}
                                {image.type === 'comparison' && <i className="fa-solid fa-table text-3xl text-purple-400"></i>}
                                {image.type === 'data' && <i className="fa-solid fa-database text-3xl text-red-400"></i>}
                              </div>
                              <div className="p-2">
                                <div className="text-xs font-medium text-gray-800 truncate">{image.description}</div>
                                <div className="text-xs text-gray-500 mt-1">{image.type === 'cover' ? '封面图' : image.type === 'detail' ? '详情图' : image.type === 'chart' ? '图表' : image.type === 'comparison' ? '对比图' : '数据图'}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 统计信息 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <h4 className="text-xs font-medium text-gray-500 mb-1">内容类型</h4>
                        <p className="text-sm font-medium text-gray-900">{secondaryContent.contentType}</p>
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <h4 className="text-xs font-medium text-gray-500 mb-1">字数</h4>
                        <p className="text-sm font-medium text-gray-900">{secondaryContent.wordCount}字</p>
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <h4 className="text-xs font-medium text-gray-500 mb-1">预估浏览量</h4>
                        <p className="text-sm font-medium text-gray-900">{secondaryContent.estimatedViews}</p>
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <h4 className="text-xs font-medium text-gray-500 mb-1">生成时间</h4>
                        <p className="text-sm font-medium text-gray-900">{secondaryContent.generatedAt}</p>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex flex-wrap gap-2">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition">
                        <i className="fa-solid fa-download mr-1"></i>下载内容
                      </button>
                      <button className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition">
                        <i className="fa-solid fa-share-alt mr-1"></i>发布到{secondaryContent.platform}
                      </button>
                      <button className="px-4 py-2 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition">
                        <i className="fa-solid fa-edit mr-1"></i>编辑内容
                      </button>
                      <button 
                        onClick={createSecondaryContent}
                        className="px-4 py-2 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 transition"
                      >
                        <i className="fa-solid fa-magic mr-1"></i>再次生成
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 长视频拆解功能 */}
        {activeTab === 'video' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">长视频智能拆解</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">视频上传</label>
                <div className="border-2 border-dashed border-gray-300 rounded-md p-8 text-center">
                  <i className="fa-solid fa-cloud-upload-alt text-4xl text-gray-400 mb-2"></i>
                  <p className="text-sm text-gray-600 mb-2">点击或拖拽视频文件到此处</p>
                  <p className="text-xs text-gray-500">支持MP4、MOV、AVI格式，最大100MB</p>
                </div>
              </div>
              
              <button 
                onClick={analyzeVideo}
                className="w-full bg-purple-600 text-white py-3 rounded-md font-medium hover:bg-purple-700 transition flex items-center justify-center"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                    解析中...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-film mr-2"></i>
                    智能解析视频
                  </>
                )}
              </button>
              
              {/* 解析结果 */}
              {selectedVideo && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">解析结果</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    <div className="font-medium text-gray-900 mb-2">{selectedVideo.title}</div>
                    <div className="text-sm text-gray-600 mb-3">时长: {selectedVideo.duration}</div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {selectedVideo.keywords.map((keyword, index) => (
                        <span key={index} className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">情感倾向</div>
                        <div className="font-medium text-gray-900">{selectedVideo.sentiment}</div>
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">观众参与度</div>
                        <div className="font-medium text-gray-900">{selectedVideo.audienceEngagement}</div>
                      </div>
                      <div className="bg-white p-3 rounded border border-gray-100">
                        <div className="text-xs text-gray-500 mb-1">提取图片</div>
                        <div className="font-medium text-gray-900">{selectedVideo.extractedImages}张</div>
                      </div>
                    </div>
                    
                    <h4 className="text-sm font-medium text-gray-700 mb-2">视频片段</h4>
                    <div className="space-y-2 mb-4">
                      {selectedVideo.segments.map(segment => (
                        <div key={segment.id} className="flex items-center justify-between p-2 bg-white border border-gray-100 rounded">
                          <div className="flex-1">
                            <div className="text-sm font-medium">{segment.title}</div>
                            <div className="text-xs text-gray-500">{segment.start} - {segment.end}</div>
                            <div className="text-xs text-gray-600 mt-1">{segment.description}</div>
                          </div>
                          <button className="text-sm text-purple-600 hover:text-purple-900 ml-4">
                            <i className="fa-solid fa-download mr-1"></i>导出
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex justify-between text-sm text-gray-600">
                      <div>{selectedVideo.subtitle}</div>
                      <button className="text-purple-600 hover:text-purple-900">
                        <i className="fa-solid fa-download mr-1"></i>导出全部
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 素材库功能 */}
        {activeTab === 'material' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">素材库管理</h2>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
                <div className="relative w-full sm:w-64">
                  <input 
                    type="text" 
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 w-full"
                    placeholder="搜索素材"
                  />
                  <i className="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
                <div className="flex space-x-2 w-full sm:w-auto">
                  <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200 flex-1 sm:flex-initial">
                    <i className="fa-solid fa-filter mr-1"></i>筛选
                  </button>
                  <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200 flex-1 sm:flex-initial">
                    <i className="fa-solid fa-upload mr-1"></i>上传素材
                  </button>
                  <button className="px-3 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 flex-1 sm:flex-initial">
                    <i className="fa-solid fa-plus mr-1"></i>新建素材
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
                {materialLibrary.map(material => (
                  <div 
                    key={material.id}
                    className={`border rounded-lg overflow-hidden ${selectedMaterials.includes(material.id) ? 'border-purple-500 bg-purple-50' : 'border-gray-200'}`}
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          {material.type === 'image' && (
                            <i className="fa-solid fa-image text-blue-500 mr-2"></i>
                          )}
                          {material.type === 'video' && (
                            <i className="fa-solid fa-video text-red-500 mr-2"></i>
                          )}
                          {material.type === 'audio' && (
                            <i className="fa-solid fa-music text-green-500 mr-2"></i>
                          )}
                          <span className="font-medium text-gray-900">{material.name}</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={selectedMaterials.includes(material.id)}
                          onChange={() => toggleMaterial(material.id)}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        类型: {material.type} | 大小: {material.size}
                      </div>
                      <div className="text-xs text-gray-500">
                        上传日期: {material.date}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 border-t flex justify-between">
                      <button className="text-sm text-gray-600 hover:text-gray-900">
                        <i className="fa-solid fa-eye mr-1"></i>预览
                      </button>
                      <button className="text-sm text-purple-600 hover:text-purple-900">
                        <i className="fa-solid fa-download mr-1"></i>下载
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedMaterials.length > 0 && (
                <div className="mt-4 flex justify-end space-x-2">
                  <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md text-sm font-medium hover:bg-gray-200">
                    <i className="fa-solid fa-trash mr-1"></i>删除选中 ({selectedMaterials.length})
                  </button>
                  <button className="px-3 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700">
                    <i className="fa-solid fa-share-alt mr-1"></i>批量导出
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 数据复盘功能 */}
        {activeTab === 'analytics' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">数据复盘大盘看板</h2>
              <div className="flex space-x-2">
                <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
                  <option>近7天</option>
                  <option selected>近30天</option>
                  <option>近90天</option>
                </select>
                <button className="px-3 py-1 bg-purple-600 text-white rounded-md text-sm font-medium flex items-center">
                  <i className="fa-solid fa-download mr-1"></i>导出报告
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* 数据概览卡片 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium text-purple-700">总发布量</div>
                      <div className="text-2xl font-bold text-gray-900 mt-1">156</div>
                      <div className="text-xs text-green-600 mt-1 flex items-center">
                        <i className="fa-solid fa-arrow-up mr-1"></i>
                        18.5% 较上月
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-file-alt text-purple-600"></i>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium text-blue-700">总浏览量</div>
                      <div className="text-2xl font-bold text-gray-900 mt-1">3.2M</div>
                      <div className="text-xs text-green-600 mt-1 flex items-center">
                        <i className="fa-solid fa-arrow-up mr-1"></i>
                        12.3% 较上月
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-eye text-blue-600"></i>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium text-green-700">互动量</div>
                      <div className="text-2xl font-bold text-gray-900 mt-1">186,420</div>
                      <div className="text-xs text-green-600 mt-1 flex items-center">
                        <i className="fa-solid fa-arrow-up mr-1"></i>
                        22.5% 较上月
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-comments text-green-600"></i>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium text-orange-700">转化率</div>
                      <div className="text-2xl font-bold text-gray-900 mt-1">5.2%</div>
                      <div className="text-xs text-green-600 mt-1 flex items-center">
                        <i className="fa-solid fa-arrow-up mr-1"></i>
                        0.4% 较上月
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-percentage text-orange-600"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* 数据概览 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 p-3 rounded-lg">
                  <div className="text-xs font-medium text-purple-700 mb-1">本周总浏览量</div>
                  <div className="text-lg font-bold text-gray-900">850,000</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <i className="fa-solid fa-arrow-up mr-1"></i>
                    12.5% 较上周
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 p-3 rounded-lg">
                  <div className="text-xs font-medium text-blue-700 mb-1">日均浏览量</div>
                  <div className="text-lg font-bold text-gray-900">121,429</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <i className="fa-solid fa-arrow-up mr-1"></i>
                    8.3% 较上周
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 p-3 rounded-lg">
                  <div className="text-xs font-medium text-green-700 mb-1">最高日浏览量</div>
                  <div className="text-lg font-bold text-gray-900">150,000</div>
                  <div className="text-xs text-gray-600 mt-1">周日</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 p-3 rounded-lg">
                  <div className="text-xs font-medium text-orange-700 mb-1">互动率</div>
                  <div className="text-lg font-bold text-gray-900">5.8%</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <i className="fa-solid fa-arrow-up mr-1"></i>
                    1.2% 较上周
                  </div>
                </div>
              </div>

              {/* 数据趋势分析 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
                  <h3 className="text-sm font-medium text-gray-900">数据趋势分析</h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium hover:bg-gray-200 transition">日</button>
                    <button className="px-3 py-1 bg-purple-600 text-white rounded-md text-xs font-medium">周</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium hover:bg-gray-200 transition">月</button>
                    <select className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>浏览量</option>
                      <option>互动量</option>
                      <option>转化率</option>
                    </select>
                  </div>
                </div>
                <div className="h-72 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 shadow-sm">
                  {/* 模拟趋势图表 */}
                  <div className="h-full relative">
                    {/* 网格线 */}
                    <div className="absolute inset-0 grid grid-rows-5 opacity-30">
                      <div className="border-b border-gray-300"></div>
                      <div className="border-b border-gray-300"></div>
                      <div className="border-b border-gray-300"></div>
                      <div className="border-b border-gray-300"></div>
                    </div>
                    
                    {/* 数据标签 */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 flex flex-col justify-between py-2">
                      <div className="text-xs font-medium text-gray-600">150K</div>
                      <div className="text-xs font-medium text-gray-600">120K</div>
                      <div className="text-xs font-medium text-gray-600">90K</div>
                      <div className="text-xs font-medium text-gray-600">60K</div>
                      <div className="text-xs font-medium text-gray-600">30K</div>
                      <div className="text-xs font-medium text-gray-600">0</div>
                    </div>
                    
                    {/* 日期标签 */}
                    <div className="absolute bottom-0 left-20 right-0 h-10 flex justify-between items-end">
                      <div className="text-xs font-medium text-gray-600">周一</div>
                      <div className="text-xs font-medium text-gray-600">周二</div>
                      <div className="text-xs font-medium text-gray-600">周三</div>
                      <div className="text-xs font-medium text-gray-600">周四</div>
                      <div className="text-xs font-medium text-gray-600">周五</div>
                      <div className="text-xs font-medium text-gray-600">周六</div>
                      <div className="text-xs font-medium text-gray-600">周日</div>
                    </div>
                    
                    {/* 折线图 */}
                    <div className="absolute left-20 right-0 top-0 bottom-10">
                      <svg className="w-full h-full" viewBox="0 0 600 300">
                        {/* 渐变区域 */}
                        <defs>
                          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
                          </linearGradient>
                        </defs>
                        {/* 填充区域 */}
                        <path 
                          d="M0,200 L85,180 L170,140 L255,160 L340,120 L425,100 L510,80 L510,300 L0,300 Z" 
                          fill="url(#areaGradient)" 
                        />
                        {/* 浏览量折线 */}
                        <path 
                          d="M0,200 L85,180 L170,140 L255,160 L340,120 L425,100 L510,80" 
                          fill="none" 
                          stroke="#8b5cf6" 
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* 数据点 */}
                        <circle cx="0" cy="200" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="85" cy="180" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="170" cy="140" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="255" cy="160" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="340" cy="120" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="425" cy="100" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                        <circle cx="510" cy="80" r="6" fill="white" stroke="#8b5cf6" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* 渠道表现 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-900 mb-4">渠道表现分析</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">渠道</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">发布量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">浏览量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">互动量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">转化率</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">趋势</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">抖</div>
                            <div className="ml-3 text-sm font-medium text-gray-900">抖音</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">52</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.5M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">82,500</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.5%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">+15.2%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900">详情</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-xs font-bold">红</div>
                            <div className="ml-3 text-sm font-medium text-gray-900">小红书</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">45</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">980K</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">58,200</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.9%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">+18.7%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900">详情</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xs font-bold">视</div>
                            <div className="ml-3 text-sm font-medium text-gray-900">视频号</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">32</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">420K</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">18,500</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">4.4%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">+10.3%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900">详情</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 text-xs font-bold">公</div>
                            <div className="ml-3 text-sm font-medium text-gray-900">公众号</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">27</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">280K</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">7,220</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">2.6%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">-2.1%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900">详情</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 文章内容排行榜 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-medium text-gray-900">文章内容排行榜</h3>
                  <div className="flex space-x-2">
                    <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
                      <option>按浏览量</option>
                      <option>按互动量</option>
                      <option>按转化率</option>
                    </select>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="border border-purple-200 rounded-lg p-3 bg-white shadow-sm">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-sm font-bold mr-2">1</div>
                        <div className="text-sm font-medium text-gray-900">2026款SUV销量排行榜</div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">抖音 · 2026-04-08</div>
                      <div className="flex items-center space-x-2 text-xs mb-2">
                        <span className="text-blue-600">浏览量: 125,000</span>
                        <span className="text-green-600">互动: 8,500</span>
                      </div>
                      <div className="text-xs text-purple-600 font-medium">爆款指数: 95</div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3 bg-white">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold mr-2">2</div>
                        <div className="text-sm font-medium text-gray-900">10万级家用车推荐</div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">小红书 · 2026-04-07</div>
                      <div className="flex items-center space-x-2 text-xs mb-2">
                        <span className="text-blue-600">浏览量: 98,000</span>
                        <span className="text-green-600">互动: 6,200</span>
                      </div>
                      <div className="text-xs text-purple-600 font-medium">爆款指数: 88</div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3 bg-white">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold mr-2">3</div>
                        <div className="text-sm font-medium text-gray-900">新能源汽车续航实测</div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">视频号 · 2026-04-06</div>
                      <div className="flex items-center space-x-2 text-xs mb-2">
                        <span className="text-blue-600">浏览量: 87,000</span>
                        <span className="text-green-600">互动: 4,800</span>
                      </div>
                      <div className="text-xs text-purple-600 font-medium">爆款指数: 85</div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3 bg-white">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold mr-2">4</div>
                        <div className="text-sm font-medium text-gray-900">二手车选购指南</div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">公众号 · 2026-04-05</div>
                      <div className="flex items-center space-x-2 text-xs mb-2">
                        <span className="text-blue-600">浏览量: 76,000</span>
                        <span className="text-green-600">互动: 3,500</span>
                      </div>
                      <div className="text-xs text-purple-600 font-medium">爆款指数: 82</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 单篇文章详细数据 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-medium text-gray-900">单篇文章详细数据</h3>
                  <div className="flex space-x-2">
                    <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
                      <option>2026款SUV销量排行榜</option>
                      <option>10万级家用车推荐</option>
                      <option>新能源汽车续航实测</option>
                      <option>二手车选购指南</option>
                    </select>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-medium text-gray-900">2026款SUV销量排行榜 - 详细数据</h4>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">抖音</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500 mb-1">浏览量</div>
                      <div className="text-xl font-bold text-gray-900">125,000</div>
                      <div className="text-xs text-green-600 mt-1">+15.2% 较预期</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500 mb-1">互动量</div>
                      <div className="text-xl font-bold text-gray-900">8,500</div>
                      <div className="text-xs text-green-600 mt-1">+20.5% 较预期</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-500 mb-1">转化率</div>
                      <div className="text-xl font-bold text-gray-900">6.8%</div>
                      <div className="text-xs text-green-600 mt-1">+1.2% 较预期</div>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="text-xs text-gray-500 mb-2">互动分布</div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>点赞</span>
                          <span>6,200 (72.9%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '72.9%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>评论</span>
                          <span>1,500 (17.6%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '17.6%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>分享</span>
                          <span>800 (9.5%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '9.5%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 同类型文章排行榜 */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">同类型文章排行榜</h4>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">排名</th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标题</th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">浏览量</th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">互动量</th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr className="bg-yellow-50">
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">1</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-gray-900">2026款SUV销量排行榜</div>
                              <div className="text-xs text-gray-500">抖音 · 2026-04-08</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">125,000</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">8,500</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                              <span className="text-green-600">当前</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">2</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-gray-900">2026年最值得买的SUV</div>
                              <div className="text-xs text-gray-500">小红书 · 2026-04-07</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">98,000</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">6,200</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                              <button className="text-purple-600 hover:text-purple-900">查看详情</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">3</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-gray-900">SUV选购全攻略</div>
                              <div className="text-xs text-gray-500">视频号 · 2026-04-06</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">87,000</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">4,800</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                              <button className="text-purple-600 hover:text-purple-900">查看详情</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">4</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-gray-900">豪华SUV对比评测</div>
                              <div className="text-xs text-gray-500">公众号 · 2026-04-05</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">76,000</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">3,500</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                              <button className="text-purple-600 hover:text-purple-900">查看详情</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">5</div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm text-gray-900">新能源SUV推荐</div>
                              <div className="text-xs text-gray-500">微博 · 2026-04-04</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">65,000</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="text-sm text-gray-900">2,800</div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                              <button className="text-purple-600 hover:text-purple-900">查看详情</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 查看明细数据按钮 */}
                  <div className="flex justify-end">
                    <button className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 flex items-center">
                      <i className="fa-solid fa-list-details mr-1"></i>查看明细数据
                    </button>
                  </div>
                </div>
              </div>

              {/* 外部渠道数据上传 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">外部渠道数据上传</h4>
                <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <i className="fa-solid fa-cloud-upload text-3xl text-gray-400 mb-3"></i>
                  <p className="text-sm text-gray-600 mb-4">上传外部渠道数据文件，支持 CSV、Excel 格式</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <label className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 cursor-pointer transition flex items-center">
                      <i className="fa-solid fa-file-upload mr-1"></i>选择文件
                      <input type="file" className="hidden" accept=".csv,.xlsx,.xls" />
                    </label>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition flex items-center">
                      <i className="fa-solid fa-question-circle mr-1"></i>上传说明
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">支持上传 Google Analytics、百度统计等平台的数据</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 渠道管理功能 */}
        {activeTab === 'channels' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">渠道管理</h2>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 flex items-center">
                <i className="fa-solid fa-plus mr-1"></i>添加渠道
              </button>
            </div>
            <div className="space-y-4">
              {/* 核心主创号 */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <i className="fa-solid fa-star text-yellow-500 mr-2"></i>
                  核心主创号 (4个)
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账号名称</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">运营平台</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账号状态</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">核心内容方向</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">负责人</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">粉丝量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">播放量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">互动率</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-电车帮选</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">抖音</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">侧重新能源车选购</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">李店斌</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.2M</div>
                          <div className="text-xs text-green-600">+12.5% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.8M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">8.2%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-油车精选</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">小红书</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">侧重燃油车选购</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">李店斌</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">850K</div>
                          <div className="text-xs text-green-600">+8.7% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">3.2M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">6.5%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-用车100讲</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">视频号</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">侧重用车百科及应急指南</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">李店斌</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">650K</div>
                          <div className="text-xs text-green-600">+5.3% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">2.1M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.8%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-养车省大米</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">公众号</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">侧重养车省钱技巧</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">李店斌</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">920K</div>
                          <div className="text-xs text-green-600">+7.8% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">4.5M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">7.2%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 扩散号矩阵 */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <i className="fa-solid fa-network-wired text-blue-500 mr-2"></i>
                  扩散号矩阵 (4个)
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账号类别</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">运营平台</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">账号状态</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">任务与内容方向</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">负责人</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">粉丝量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">播放量</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">互动率</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-电车选购</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">抖音</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">聚焦选买与用车类内容，通过不同视角进行二创分发</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">郝佳津</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">450K</div>
                          <div className="text-xs text-green-600">+15.8% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.8M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">6.3%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-油车测评</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">小红书</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">聚焦选买与用车类内容，强化经验感与用户搜索习惯养成</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">郝佳津</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">380K</div>
                          <div className="text-xs text-green-600">+12.3% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.5M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.8%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-用车小课堂</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">视频号</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">聚焦选买与用车类内容，利用视频号社交裂变属性进行扩散</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">郝佳津</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">320K</div>
                          <div className="text-xs text-green-600">+8.5% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.2M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">5.2%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">跪车弟-养车干货铺</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">公众号</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">已开</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">聚焦选买与用车类内容，配合卡片、图文形式进行流量引流</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">郝佳津</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">410K</div>
                          <div className="text-xs text-green-600">+10.2% 本月</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">1.6M</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">6.1%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <a href="#" className="text-purple-600 hover:text-purple-900 mr-3">编辑</a>
                          <a href="#" className="text-gray-600 hover:text-gray-900">查看</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 渠道分组 */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-900 mb-3">渠道分组</h3>
                <div className="flex flex-wrap gap-2">
                  <div className="bg-gray-100 rounded-md px-3 py-1 flex items-center">
                    <span className="text-sm text-gray-800">全部渠道</span>
                    <span className="ml-2 bg-gray-200 rounded-full px-2 py-0.5 text-xs text-gray-700">5</span>
                  </div>
                  <div className="bg-gray-100 rounded-md px-3 py-1 flex items-center">
                    <span className="text-sm text-gray-800">主流平台</span>
                    <span className="ml-2 bg-gray-200 rounded-full px-2 py-0.5 text-xs text-gray-700">4</span>
                  </div>
                  <div className="bg-gray-100 rounded-md px-3 py-1 flex items-center">
                    <span className="text-sm text-gray-800">新兴平台</span>
                    <span className="ml-2 bg-gray-200 rounded-full px-2 py-0.5 text-xs text-gray-700">1</span>
                  </div>
                  <div className="bg-gray-100 rounded-md px-3 py-1 flex items-center">
                    <span className="text-sm text-gray-800">高优先级</span>
                    <span className="ml-2 bg-gray-200 rounded-full px-2 py-0.5 text-xs text-gray-700">3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="border-t border-gray-200 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-500 mb-4 md:mb-0">
            © 2026 汽车之家 Data Agent. 保留所有权利.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">使用条款</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">隐私政策</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">联系我们</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default NewMediaOperation