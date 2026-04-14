import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const UserOperation = () => {
  const navigate = useNavigate()
  const [userInput, setUserInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [currentSuggestions, setCurrentSuggestions] = useState([
    '帮我圈选北京地区关注SUV的流失车主，预算5000发洗车券促活。',
    '分析昨日SU7区域召回活动的CVR低原因',
    '生成一条App Push洗车券召回文案',
    '查看今日App全站流量异动和漏斗流失卡点',
    '帮我设计一个五一出游车主保养福利活动',
    '分析近7天车主专区券核销率下降原因',
    '生成一条微信公众号推文，推广新车上市',
    '帮我制定一个站内投放策略，提升用户增长'
  ])
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'assistant',
      type: 'text',
      content: '您好，PM！我是汽车之家运营增长Agent。目前已打通 CDP画像库、AIGC物料中台与数据大盘。我可以通过对话帮您完成端到端的拉新促活工作。您可以直接打字告诉我需求，或者点击右上角【全域数据大盘】查看昨日数据的异动。'
    }
  ])
  
  const chatContainerRef = useRef(null)

  const scrollToBottom = () => {
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
      }
    }, 100)
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatHistory])

  const suggestionIcon = (text) => {
    if (text.includes('圈选') || text.includes('促活')) {
      return <i className="fa-solid fa-bullseye text-orange-400 mr-1"></i>
    }
    if (text.includes('大盘') || text.includes('总结') || text.includes('诊断')) {
      return <i className="fa-solid fa-chart-line text-blue-500 mr-1"></i>
    }
    if (text.includes('生成') || text.includes('文案')) {
      return <i className="fa-solid fa-wand-magic-sparkles text-purple-500 mr-1"></i>
    }
    return <i className="fa-solid fa-bolt text-yellow-500 mr-1"></i>
  }

  const autoFill = (text) => {
    setUserInput(text)
    setCurrentSuggestions([])
    sendMessage()
  }

  const sendMessage = () => {
    if (!userInput.trim() || isTyping) return
    
    const query = userInput
    setChatHistory(prev => [...prev, { role: 'user', content: query }])
    setUserInput('')
    setIsTyping(true)
    setCurrentSuggestions([])
    
    setTimeout(() => {
      setIsTyping(false)
      
      // 分析对话历史，确定当前对话上下文
      const lastAssistantMessage = chatHistory[chatHistory.length - 1]
      const context = lastAssistantMessage ? lastAssistantMessage.type : 'initial'
      
      // 多轮对话处理
      if (context === 'targeting' && (query.includes('生成') || query.includes('物料'))) {
        // 从圈人结果生成物料
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'aigc' }])
        setCurrentSuggestions([
          '一键开启 A/B 投放',
          '生成更多变体文案',
          '调整投放渠道'
        ])
      } else if (context === 'aigc' && (query.includes('投放') || query.includes('发布'))) {
        // 投放物料
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'success' }])
        setCurrentSuggestions([
          '查看投放效果',
          '调整投放策略',
          '返回主菜单'
        ])
      } else if (context === 'anomaly' && (query.includes('修复') || query.includes('补发'))) {
        // 采纳修复策略
        setChatHistory(prev => [...prev, { 
          role: 'assistant', 
          type: 'text', 
          content: '已采纳修复策略，正在全量补发中。预计30分钟内完成推送。修复措施：1. 将欢迎语压缩至20字 2. 将【发券节点】前置为卡片直出 3. 优化跳转链路，减少用户操作步骤' 
        }])
        setCurrentSuggestions([
          '查看补发效果',
          '分析历史同类活动',
          '返回主菜单'
        ])
      } else if (query.includes('诊断') && query.includes('SU7')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'anomaly' }])
        setCurrentSuggestions([
          '采纳修复策略，立刻全量补发',
          '对比历史同类活动的数据',
          '退回主菜单'
        ])
      } else if (query.includes('圈选') || query.includes('车主') || query.includes('预算')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'targeting' }])
        setCurrentSuggestions([
          '根据画像生成触达物料',
          '查看类似人群的历史投放效果',
          '调整圈选条件'
        ])
      } else if (query.includes('生成') || query.includes('文案') || query.includes('推文')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'aigc' }])
        setCurrentSuggestions([
          '一键开启 A/B 投放',
          '生成更多变体文案',
          '调整投放渠道'
        ])
      } else if (query.includes('分析') || query.includes('大盘') || query.includes('流量') || query.includes('漏斗')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'text', content: '已为您分析完成，以下是数据洞察：流量异动：今日主App全站流量较昨日增长12%，主要来自新车上市活动的引流。漏斗流失卡点：注册环节转化率下降3个百分点，可能与新用户引导流程有关。建议：优化注册流程，减少表单字段，增加社交登录选项。' }])
        setCurrentSuggestions([
          '查看详细数据大盘',
          '分析具体流失环节',
          '制定优化方案'
        ])
      } else if (query.includes('设计') || query.includes('活动')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'text', content: '已为您设计完成活动方案：活动主题：五一出游车主保养福利活动 活动内容：1. 车主专享8折保养套餐 2. 免费洗车券 3. 出游必备应急包 活动时间：4月25日-5月5日 建议投放渠道：App Push、站内信、微信公众号' }])
        setCurrentSuggestions([
          '生成活动宣传文案',
          '制定投放策略',
          '设置活动预算'
        ])
      } else if (query.includes('制定') || query.includes('策略')) {
        setChatHistory(prev => [...prev, { role: 'assistant', type: 'text', content: '已为您制定站内投放策略：目标：提升用户增长，增加DAU 投放渠道：1. 首页信息流 2. 搜索结果页 3. 车型详情页 投放内容：新车上市信息、促销活动、车主福利 投放时间：每日18:00-22:00高峰期' }])
        setCurrentSuggestions([
          '生成投放物料',
          '设置投放预算',
          '查看投放效果'
        ])
      } else if (query.includes('返回') || query.includes('主菜单')) {
        // 返回主菜单
        setCurrentSuggestions([
          '帮我圈选北京地区关注SUV的流失车主，预算5000发洗车券促活。',
          '分析昨日SU7区域召回活动的CVR低原因',
          '生成一条App Push洗车券召回文案',
          '查看今日App全站流量异动和漏斗流失卡点',
          '帮我设计一个五一出游车主保养福利活动',
          '分析近7天车主专区券核销率下降原因',
          '生成一条微信公众号推文，推广新车上市',
          '帮我制定一个站内投放策略，提升用户增长'
        ])
        setChatHistory(prev => [...prev, { 
          role: 'assistant', 
          type: 'text', 
          content: '已返回主菜单，您可以选择以下快捷操作，或直接输入您的需求。' 
        }])
      } else {
        setChatHistory(prev => [...prev, {
          role: 'assistant',
          type: 'text',
          content: '已收到您的指令。底层模型正在分析中... 若需执行具体操作，请尝试输入更详细的“人群条件”或“内容主题”。'
        }])
        setCurrentSuggestions([
          '帮我圈选北京地区关注SUV的流失车主，预算5000发洗车券促活。',
          '总结一下今天主App全站流量异动和漏斗流失卡点',
          '结合热门新能源车型，自动生成几篇小红书导流爆款文案'
        ])
      }
    }, 1200)
  }

  const triggerAction = (action) => {
    setIsTyping(true)
    setCurrentSuggestions([])
    
    setTimeout(() => {
      setIsTyping(false)
      if (action === 'generate') {
        setChatHistory(prev => [...prev, {
          role: 'user',
          content: '使用这批人群包，帮我生成带洗车券钩子的 App Push 文案。'
        }])
        setTimeout(() => {
          setChatHistory(prev => [...prev, { role: 'assistant', type: 'aigc' }])
        }, 1000)
      } else if (action === 'deploy') {
        setChatHistory(prev => [...prev, {
          role: 'user',
          content: '确认生成素材，一键推送。'
        }])
        setTimeout(() => {
          setChatHistory(prev => [...prev, { role: 'assistant', type: 'success' }])
          setCurrentSuggestions([
            '前往【全域大盘】查看漏斗',
            '保存当前策略模板',
            '新建其他活动'
          ])
        }, 1000)
      } else if (action === 'fix-strategy') {
        setChatHistory(prev => [...prev, {
          role: 'user',
          content: '应用该修复策略（将洗车券前置），向流失的高潜用户发起紧急补偿推送。'
        }])
        setTimeout(() => {
          setChatHistory(prev => [...prev, { role: 'assistant', type: 'success' }])
          setCurrentSuggestions([
            '实时查看补偿链路 CTR',
            '退出并回到首页'
          ])
        }, 1200)
      }
    }, 500)
  }

  const resetChat = () => {
    setChatHistory([
      {
        role: 'assistant',
        type: 'text',
        content: '您好，PM！我是汽车之家运营增长Agent。<br>目前已打通 <b>CDP画像库、AIGC物料中台与数据大盘</b>。我可以通过对话帮您完成端到端的拉新促活工作。<br><br>您可以直接打字告诉我需求，或者点击右上角<b>【全域数据大盘】</b>查看昨日数据的异动。'
      }
    ])
    setCurrentSuggestions([
      '帮我圈选北京地区关注SUV的流失车主，预算5000发洗车券促活。',
      '总结一下今天主App全站流量异动和漏斗流失卡点',
      '结合热门新能源车型，自动生成几篇小红书导流爆款文案'
    ])
  }

  const diveIntoDashboardAction = (queryText) => {
    setShowDashboard(false)
    setTimeout(() => {
      autoFill(queryText)
    }, 300)
  }

  return (
    <div className="h-screen flex flex-col bg-white relative overflow-hidden">
      <header className="bg-white shadow-sm border-b px-4 sm:px-6 py-3 flex justify-between items-center z-20 shrink-0">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-primary transition"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <div className="flex items-center space-x-2 border-l pl-4 border-gray-200">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-400 text-white rounded-lg flex items-center justify-center text-sm">
              <i className="fa-solid fa-robot"></i>
            </div>
            <span className="font-bold text-gray-800 text-lg">
              运营增长Agent 
              <span className="text-[10px] font-normal bg-green-100 text-green-600 px-1.5 py-0.5 rounded ml-2 align-top">在线</span>
            </span>
          </div>
        </div>
        <div className="flex space-x-4 items-center">
          <button 
            onClick={() => setShowDashboard(true)}
            className="text-sm font-bold text-primary bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition flex items-center shadow-sm"
          >
            <i className="fa-solid fa-chart-line mr-2"></i>全域数据大盘
          </button>
          <button 
            onClick={() => setShowHistory(true)}
            className="text-sm text-gray-500 hover:text-gray-800 transition"
          >
            <i className="fa-solid fa-clock-rotate-left mr-1"></i>历史会话
          </button>
          <button 
            onClick={resetChat}
            className="text-sm text-gray-400 hover:text-red-500 transition"
          >
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </header>

      <main 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50/50 relative"
      >
        <div className="max-w-4xl mx-auto space-y-6 pb-24">
          {chatHistory.map((msg, index) => (
            <div key={index} className="fade-in">
              {msg.role === 'user' ? (
                <div className="flex justify-end items-start mb-6">
                  <div className="bg-primary text-white px-4 sm:px-5 py-3 shadow-sm chat-bubble-user max-w-[80%] text-sm leading-relaxed">
                    {msg.content}
                  </div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full ml-3 flex items-center justify-center text-gray-500 text-xs shrink-0 font-bold">
                    PM
                  </div>
                </div>
              ) : (
                <div className="flex justify-start items-start mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-400 text-white rounded-full mr-3 flex items-center justify-center text-xs shrink-0 mt-1 shadow-sm">
                    <i className="fa-solid fa-robot"></i>
                  </div>
                  <div className="max-w-[85%] w-full">
                    {msg.type === 'text' && (
                      <div className="bg-white border border-gray-100 inline-block px-4 sm:px-5 py-3 shadow-sm chat-bubble-ai text-sm text-gray-700 leading-relaxed">
                        {msg.content}
                      </div>
                    )}

                    {msg.type === 'targeting' && (
                      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden inline-block w-full max-w-lg mt-2">
                        <div className="bg-blue-50/50 px-4 py-2 border-b flex justify-between items-center text-sm">
                          <span className="font-bold text-gray-800">
                            <i className="fa-solid fa-filter text-primary mr-1"></i> CD 圈人计算完毕
                          </span>
                          <span className="text-xs text-gray-400">耗时: 0.8s</span>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-4 border-b pb-4">
                            <div className="text-3xl font-extrabold text-primary">
                              24,500 <span className="text-sm font-normal text-gray-500">人</span>
                            </div>
                            <div className="text-right text-xs text-gray-500 space-y-1">
                              <div>地域: <span className="font-medium text-gray-700 bg-gray-100 px-1 rounded">北京</span></div>
                              <div>偏好: <span className="font-medium text-gray-700 bg-gray-100 px-1 rounded">底盘/SUV</span></div>
                            </div>
                          </div>
                          <div className="bg-orange-50 p-2 text-xs text-orange-700 mb-3 rounded flex items-center">
                            <i className="fa-solid fa-lightbulb mr-2 text-orange-500"></i>
                            AI建议：当前人群活跃度极低，建议配合“刚需利益点（如洗车券）”召回。
                          </div>
                          <button 
                            onClick={() => triggerAction('generate')}
                            className="w-full bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-black transition shadow"
                          >
                            根据画像生成触达物料
                          </button>
                        </div>
                      </div>
                    )}

                    {msg.type === 'aigc' && (
                      <div className="bg-white border border-gray-200 rounded-xl shadow-sm w-full max-w-2xl mt-2">
                        <div className="px-4 py-3 border-b flex items-center justify-between bg-gray-50">
                          <span className="font-bold text-sm text-gray-800">
                            <i className="fa-solid fa-wand-magic-sparkles text-orange-500 mr-2"></i>
                            多模态物料与配置台
                          </span>
                        </div>
                        <div className="p-4 space-y-4">
                          <div className="flex flex-col sm:flex-row gap-4 text-sm">
                            <div className="w-full sm:w-1/2">
                              <label className="block text-xs text-gray-500 mb-1">触达通道 (Channel)</label>
                              <select className="w-full border rounded p-2 focus:border-primary outline-none">
                                <option>App Push (首选)</option>
                                <option>站内信</option>
                              </select>
                            </div>
                            <div className="w-full sm:w-1/2">
                              <label className="block text-xs text-gray-500 mb-1">引流动作 (Hook Action)</label>
                              <select className="w-full border rounded p-2 focus:border-primary outline-none">
                                <option>跳转【选车智能体】发券</option>
                                <option>跳转指定H5活动页</option>
                              </select>
                            </div>
                          </div>
                          <div className="border-2 rounded-lg p-3 border-primary bg-blue-50/20 relative">
                            <div className="absolute top-0 right-0 bg-primary text-white text-[10px] px-2 py-0.5 rounded-bl-lg">
                              最优转化预估
                            </div>
                            <div className="font-bold text-gray-800 text-sm mb-1 mt-1">
                              🎁 免费洗车券待领取！周末去野一下？
                            </div>
                            <p className="text-xs text-gray-600">
                              北京路况实测！这台SUV的底盘质感打消了你的顾虑。点击查看全网真实车主评价，并领取您的专属洗车券🚗
                            </p>
                          </div>
                          <div className="pt-2 flex justify-end">
                            <button 
                              onClick={() => triggerAction('deploy')}
                              className="bg-primary text-white px-6 py-2.5 rounded-lg shadow-md hover:bg-blue-600 transition flex items-center text-sm font-bold"
                            >
                              <i className="fa-solid fa-paper-plane mr-2"></i>一键开启 A/B 投放
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {msg.type === 'anomaly' && (
                      <div className="bg-white border border-red-200 rounded-xl shadow-sm w-full max-w-2xl mt-2 overflow-hidden">
                        <div className="px-4 py-3 border-b border-red-100 bg-red-50 flex items-center justify-between">
                          <span className="font-bold text-sm text-red-700">
                            <i className="fa-solid fa-stethoscope mr-2"></i> 活动专项诊断报告
                          </span>
                          <span className="text-xs text-red-500">数据源: CDP实时大盘</span>
                        </div>
                        <div className="p-4">
                          <div className="text-sm font-bold text-gray-800 mb-3 border-b pb-2">
                            被诊断对象：【昨日 SU7 区域召回活动】
                          </div>
                          <div className="flex flex-col sm:flex-row items-start space-x-6 mb-4">
                            <div className="text-center w-full sm:w-1/3 mb-4 sm:mb-0">
                              <div className="text-xs text-gray-500 mb-1">端到端转化率 (CVR)</div>
                              <div className="text-3xl font-bold text-red-600">1.2%</div>
                              <div className="text-[10px] text-gray-400 mt-1">远低于大盘 3.5% 均值</div>
                            </div>
                            <div className="flex-1 text-sm text-gray-700 border-t sm:border-t-0 sm:border-l sm:pl-4 space-y-2 pt-4 sm:pt-0">
                              <p>
                                <span className="font-bold text-gray-800">流失节点定界：</span>
                                漏斗显示，前端 Push <b>点击率正常 (4.8%)</b>，但在【唤起选车智能体 ➜ 领取洗车券】这一步，跳出率高达 <b>75%</b>。
                              </p>
                              <p>
                                <span className="font-bold text-gray-800">根因分析：</span>
                                智能体欢迎语过长，且未将“洗车券”按钮前置，导致用户失去耐心。
                              </p>
                            </div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs text-blue-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <span>💡 应对策略：将欢迎语压缩至20字，并将【发券节点】前置为卡片直出。</span>
                            <button 
                              onClick={() => triggerAction('fix-strategy')}
                              className="bg-primary text-white px-3 py-1.5 rounded hover:bg-blue-600 transition shadow-sm font-medium whitespace-nowrap"
                            >
                              应用修复并重新下发
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {msg.type === 'success' && (
                      <div className="bg-green-50 border border-green-200 px-4 py-3 rounded-lg flex items-center text-sm text-green-700 shadow-sm mt-2">
                        <i className="fa-solid fa-circle-check text-xl mr-3"></i>
                        <div>
                          <div className="font-bold">执行成功！已推入底层大盘调度池。</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start items-center fade-in">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-400 text-white rounded-full mr-3 flex items-center justify-center text-xs">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="bg-white border border-gray-100 inline-block px-4 py-3 shadow-sm chat-bubble-ai typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="bg-white px-4 sm:px-6 py-4 border-t z-20 shrink-0">
        <div className="max-w-5xl mx-auto relative">
          <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-3">
            {currentSuggestions.map((suggestion, i) => (
              <button 
                key={i}
                onClick={() => autoFill(suggestion)}
                className="shrink-0 bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-xs shadow-sm hover:border-primary hover:text-primary transition flex items-center"
              >
                {suggestionIcon(suggestion)}
                {suggestion}
              </button>
            ))}
          </div>
          <div className="relative shadow-sm rounded-xl border focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary bg-white flex items-center">
            <input 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              type="text"
              placeholder="向 Agent 描述你的拉新、促活需求，或要求查询数据..."
              className="w-full py-4 pl-4 pr-12 rounded-xl focus:outline-none text-gray-700 bg-transparent"
              disabled={isTyping}
            />
            <button 
              onClick={sendMessage}
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex justify-center items-center rounded-lg text-white transition-colors ${
                userInput.trim() && !isTyping ? 'bg-primary hover:bg-blue-600 shadow' : 'bg-gray-300 cursor-not-allowed'
              }`}
              disabled={!userInput.trim() || isTyping}
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>

      {showDashboard && (
        <div className="fixed inset-0 bg-gray-900/70 z-50 flex justify-center items-center backdrop-blur-sm p-4 md:p-8 fade-in">
          <div className="bg-white w-full max-w-7xl h-full rounded-2xl shadow-2xl flex flex-col overflow-hidden relative">
            <div className="px-4 sm:px-6 py-4 border-b flex justify-between items-center bg-gray-900 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 text-blue-400 rounded-lg flex items-center justify-center text-xl">
                  <i className="fa-solid fa-chart-pie"></i>
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-wider">运营增长 Agent · 全域数据与效果大盘</h2>
                  <p className="text-xs text-gray-400 mt-0.5">数据最后更新时间: 今日 17:00 | 数据源: CDP & 业务归因池</p>
                </div>
              </div>
              <button 
                onClick={() => setShowDashboard(false)}
                className="text-gray-400 hover:text-white p-2 transition"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto bg-gray-100 p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">智能体贡献总 DAU</div>
                  <div className="text-2xl font-extrabold text-gray-800">12,450</div>
                  <div className="text-[10px] text-green-500 mt-1">
                    <i className="fa-solid fa-arrow-up"></i> Q2进度 22%
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">新媒体全域获客数</div>
                  <div className="text-2xl font-extrabold text-gray-800">3,124</div>
                  <div className="text-[10px] text-green-500 mt-1">
                    <i className="fa-solid fa-arrow-up"></i> 环比 +4.2%
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">车主专区券核销率</div>
                  <div className="text-2xl font-extrabold text-gray-800">34.5%</div>
                  <div className="text-[10px] text-orange-500 mt-1">
                    <i className="fa-solid fa-arrow-down"></i> 环比 -1.2%
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border shadow-sm bg-gradient-to-br from-blue-50 to-white">
                  <div className="text-blue-600 font-bold text-sm mb-1">
                    <i className="fa-solid fa-wand-magic-sparkles"></i> AI 节省算力/工时
                  </div>
                  <div className="text-2xl font-extrabold text-blue-800">
                    420 <span className="text-sm font-normal">小时</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-1 bg-white rounded-xl border shadow-sm p-5 flex flex-col">
                  <h3 className="font-bold text-gray-800 mb-4 flex justify-between items-center text-sm">
                    <span>
                      <i className="fa-solid fa-filter text-primary mr-2"></i>
                      全域促活链路漏斗 (近7天)
                    </span>
                  </h3>
                  <div className="flex-1 flex flex-col justify-center w-full max-w-[200px] mx-auto space-y-1">
                    <div className="bg-blue-600 h-12 w-full rounded flex items-center justify-between px-3 text-white shadow">
                      <span className="text-xs">人群触达</span>
                      <span className="font-bold">100w+</span>
                    </div>
                    <div className="flex justify-center">
                      <i className="fa-solid fa-caret-down text-gray-300"></i>
                    </div>
                    <div className="bg-blue-500 h-12 w-4/5 mx-auto rounded flex items-center justify-between px-3 text-white shadow">
                      <span className="text-xs">有效点击</span>
                      <span className="font-bold">8.4w</span>
                    </div>
                    <div className="flex justify-center">
                      <i className="fa-solid fa-caret-down text-gray-300"></i>
                    </div>
                    <div className="bg-blue-400 h-12 w-3/5 mx-auto rounded flex items-center justify-between px-3 text-white shadow">
                      <span className="text-xs">唤起智能体</span>
                      <span className="font-bold">1.2w</span>
                    </div>
                    <div className="flex justify-center">
                      <i className="fa-solid fa-caret-down text-gray-300"></i>
                    </div>
                    <div className="bg-orange-500 h-12 w-2/5 mx-auto rounded flex items-center justify-between px-3 text-white shadow">
                      <span className="text-xs">完成核心动作</span>
                      <span className="font-bold">4.2k</span>
                    </div>
                  </div>
                  <div className="mt-4 text-[10px] text-gray-400 text-center border-t pt-3">
                    漏斗流失最严重节点：唤起智能体 ➜ 完成动作 (流失率 65%)
                  </div>
                </div>
                <div className="col-span-1 lg:col-span-2 bg-white rounded-xl border shadow-sm flex flex-col overflow-hidden">
                  <div className="px-5 py-4 border-b flex justify-between items-center bg-gray-50/50">
                    <h3 className="font-bold text-gray-800 text-sm">
                      <i className="fa-solid fa-ranking-star text-orange-500 mr-2"></i>
                      Agent 生成策略 ROI 排行榜
                    </h3>
                    <button className="text-xs text-primary border border-primary px-3 py-1 rounded hover:bg-primary hover:text-white transition">
                      导出报表
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 text-gray-500 border-b">
                        <tr>
                          <th className="px-5 py-3">策略名称</th>
                          <th className="px-5 py-3">投放渠道</th>
                          <th className="px-5 py-3">实际消耗 (预算)</th>
                          <th className="px-5 py-3">转化率 (CVR)</th>
                          <th className="px-5 py-3 text-right">大盘联动操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-gray-700">
                        <tr className="hover:bg-blue-50/50 transition">
                          <td className="px-5 py-4 font-medium">北京雷军同款车系 竞品人群截流</td>
                          <td className="px-5 py-4">
                            <span className="bg-red-50 text-red-600 px-2 py-1 rounded border border-red-100">小红书矩阵</span>
                          </td>
                          <td className="px-5 py-4">极低 (纯AIGC算力)</td>
                          <td className="px-5 py-4 text-green-600 font-bold">5.8% (优于大盘)</td>
                          <td className="px-5 py-4 text-right">
                            <button 
                              onClick={() => diveIntoDashboardAction('根据小红书的优质爆款数据，帮我复用到抖音渠道再生成一波')}
                              className="text-primary hover:underline"
                            >
                              <i className="fa-solid fa-copy mr-1"></i>让 Agent 拓客
                            </button>
                          </td>
                        </tr>
                        <tr className="bg-red-50/20 hover:bg-red-50/40 transition">
                          <td className="px-5 py-4 font-medium">昨日 SU7 区域降价召回活动</td>
                          <td className="px-5 py-4">
                            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100">App Push</span>
                          </td>
                          <td className="px-5 py-4 text-red-500 font-bold">¥ 8,400 (预算预警)</td>
                          <td className="px-5 py-4 text-red-600 font-bold">
                            1.2% (低于预期) <i className="fa-solid fa-circle-exclamation ml-1"></i>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button 
                              onClick={() => diveIntoDashboardAction('深度诊断一下【昨日 SU7 区域召回活动】，为什么CVR这么低？')}
                              className="bg-red-100 text-red-600 px-3 py-1.5 rounded shadow-sm hover:bg-red-500 hover:text-white transition font-medium flex items-center ml-auto"
                            >
                              <i className="fa-solid fa-robot mr-1"></i>一键诊断原因
                            </button>
                          </td>
                        </tr>
                        <tr className="hover:bg-blue-50/50 transition">
                          <td className="px-5 py-4 font-medium">五一出游前夕 站内保养福利</td>
                          <td className="px-5 py-4">
                            <span className="bg-orange-50 text-orange-600 px-2 py-1 rounded border border-orange-100">首页信息流</span>
                          </td>
                          <td className="px-5 py-4">¥ 1,200</td>
                          <td className="px-5 py-4">3.4% (正常)</td>
                          <td className="px-5 py-4 text-right">
                            <button 
                              onClick={() => diveIntoDashboardAction('查看五一保养福利的数据明细')}
                              className="text-gray-500 hover:text-primary transition"
                            >
                              <i className="fa-solid fa-eye mr-1"></i>查看明细
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="fixed inset-0 bg-gray-900/30 z-40 flex justify-end backdrop-blur-[2px] transition-opacity">
          <div className="w-[320px] bg-white h-full shadow-2xl flex flex-col animate-slide-in-right border-l">
            <div className="px-5 py-4 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-800 flex items-center">
                <i className="fa-solid fa-clock-rotate-left mr-2 text-primary"></i>
                历史会话
              </h3>
              <button 
                onClick={() => setShowHistory(false)}
                className="text-gray-400 hover:text-gray-700 p-1 transition"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>
            <div className="flex-1 p-4 bg-white text-sm text-gray-400 text-center mt-10">
              暂无深度会话记录
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserOperation