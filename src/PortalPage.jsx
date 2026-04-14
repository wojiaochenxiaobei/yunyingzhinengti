import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const PortalPage = () => {
  const navigate = useNavigate()
  
  const enterAgent = () => {
    // 跳转到用户运营智能体页面
    navigate('/user-operation')
  }

  const enterNewMediaAgent = () => {
    // 跳转到新媒体运营智能体页面
    navigate('/new-media')
  }

  return (
    <div className="h-full overflow-y-auto bg-hero-gradient relative">
      <header className="absolute top-0 w-full px-8 py-5 flex justify-between items-center z-20">
        <div className="flex items-center space-x-2">
          <span className="text-[#FF6600] font-black text-2xl tracking-tighter">汽车之家</span>
          <span className="text-textMain font-bold text-xl ml-2">Data Agent</span>
        </div>
        <button className="bg-primary text-white px-6 py-2 rounded shadow-sm text-sm font-medium hover:bg-blue-600 transition">登录</button>
      </header>

      <div className="max-w-[1400px] mx-auto px-8 pt-32 pb-16 flex items-center justify-between relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-extrabold text-textMain mb-6 tracking-tight">智能数据平台</h1>
          <p className="text-lg text-textSub mb-10 leading-relaxed">
            五大智能Agent协同工作，让数据分析变得简单高效，一站式解决企业数据需求
          </p>
          <button className="bg-primary text-white px-8 py-3.5 rounded-lg shadow-lg shadow-blue-500/30 text-base font-bold hover:bg-blue-600 transition hover:-translate-y-0.5">
            立即体验
          </button>
        </div>
        <div className="hidden lg:block w-[500px] h-[300px] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-2xl transform rotate-3 scale-105 blur-sm"></div>
          <div className="absolute inset-0 bg-white/80 backdrop-blur border border-gray-100 rounded-2xl shadow-xl flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* 中心数据图标 */}
              <i className="fa-solid fa-database text-8xl text-blue-500"></i>
              
              {/* 环绕的智能Agent图标 */}
              <div className="absolute top-6 right-10 bg-blue-500 text-white p-3 rounded-xl shadow-lg transform rotate-12">
                <i className="fa-solid fa-chart-line"></i>
              </div>
              <div className="absolute bottom-8 left-12 bg-purple-600 text-white p-3 rounded-xl shadow-lg transform -rotate-6">
                <i className="fa-solid fa-brain"></i>
              </div>
              <div className="absolute top-16 left-16 bg-green-500 text-white p-2 rounded-lg shadow-md transform -rotate-15">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="absolute bottom-12 right-16 bg-orange-500 text-white p-2 rounded-lg shadow-md transform rotate-15">
                <i className="fa-solid fa-lightbulb"></i>
              </div>
              
              {/* 数据流动效果 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-4 border-dashed border-blue-300/50 rounded-full animate-spin-slow"></div>
                <div className="absolute w-32 h-32 border-2 border-dotted border-purple-300/50 rounded-full animate-spin-slow animation-delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 mb-16 relative z-10">
        <div className="grid grid-cols-5 gap-4">
          <div className="glass-card rounded-xl p-5 hover:shadow-lg transition cursor-pointer">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-bold text-gray-800">问数Agent</h4>
              <span className="text-[10px] bg-blue-50 text-primary px-1.5 py-0.5 rounded border border-blue-100">BI</span>
            </div>
            <p className="text-xs text-gray-500">自然语言查询，数据即问即答</p>
          </div>
          <div className="glass-card rounded-xl p-5 hover:shadow-lg transition cursor-pointer">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-bold text-gray-800">数据资产Agent</h4>
              <span className="text-[10px] bg-cyan-50 text-cyan-600 px-1.5 py-0.5 rounded border border-cyan-100">数据</span>
            </div>
            <p className="text-xs text-gray-500">智能资产管理，数据价值挖掘</p>
          </div>
          <div onClick={enterAgent} className="glass-card rounded-xl p-5 shadow-md border-primary/30 transform hover:-translate-y-1 transition cursor-pointer relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-10 h-10 bg-primary/10 rounded-bl-full transition group-hover:scale-150"></div>
            <div className="flex items-center space-x-2 mb-2 relative z-10">
              <h4 className="font-bold text-primary">运营增长Agent</h4>
              <span className="text-[10px] bg-orange-50 text-orange-500 px-1.5 py-0.5 rounded border border-orange-100">增长</span>
            </div>
            <p className="text-xs text-gray-500 relative z-10">千人千面物料生成，自动化促活拉新</p>
          </div>
          <div onClick={enterNewMediaAgent} className="glass-card rounded-xl p-5 shadow-md border-purple-300/30 transform hover:-translate-y-1 transition cursor-pointer relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-10 h-10 bg-purple-100 rounded-bl-full transition group-hover:scale-150"></div>
            <div className="flex items-center space-x-2 mb-2 relative z-10">
              <h4 className="font-bold text-purple-600">新媒体运营Agent</h4>
              <span className="text-[10px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded border border-purple-100">媒体</span>
            </div>
            <p className="text-xs text-gray-500 relative z-10">内容生成与分发，全平台数据监测</p>
          </div>
          <div className="glass-card rounded-xl p-5 hover:shadow-lg transition cursor-pointer">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-bold text-gray-800">实时开发Agent</h4>
              <span className="text-[10px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded border border-red-100">研发</span>
            </div>
            <p className="text-xs text-gray-500">实时数据处理，开发流程自动化</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 mb-24 relative z-10">
        <h2 className="text-3xl font-bold text-center text-textMain mb-4">智能Agent全家桶</h2>
        <p className="text-center text-textSub mb-12 max-w-2xl mx-auto">每个Agent都有其独特的专业能力，分工协作为企业提供最优的数据解决方案</p>
        
        <div className="grid grid-cols-3 gap-6">
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">问数Agent</h3>
            <p className="text-sm text-gray-500 mb-4">自然语言查询，数据秒回答案，机器学习SAAS，日常智能问答轻松搞定各种数据问题</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>智能数据查询</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>自动图表生成</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>多维度对比</li>
            </ul>
            <button className="w-full bg-primary text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition">立即体验</button>
          </div>
          
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">数据资产Agent</h3>
            <p className="text-sm text-gray-500 mb-4">智能资产管理，价值持续展现，制定企业数据标准，对资产盘点与分类</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>资产全景视图</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>数据价值评估</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>资产血缘分析</li>
            </ul>
            <button className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition">敬请期待</button>
          </div>
          
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">运营增长Agent</h3>
            <p className="text-sm text-gray-500 mb-4">智能用户运营，提升用户增长与留存，个性化运营策略</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>用户行为分析</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>个性化运营策略</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>智能投放管理</li>
            </ul>
            <button onClick={enterAgent} className="w-full bg-primary text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600 transition">立即体验</button>
          </div>
          
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">新媒体运营Agent</h3>
            <p className="text-sm text-gray-500 mb-4">内容生成与分发，全平台数据监测，热点话题挖掘</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>内容自动生成</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>多平台数据分析</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>热点话题监测</li>
            </ul>
            <button onClick={enterNewMediaAgent} className="w-full bg-purple-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-purple-700 transition">立即体验</button>
          </div>
          
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">实时开发Agent</h3>
            <p className="text-sm text-gray-500 mb-4">实时数据处理，开发流程自动化，支持批流一体，提升开发效率</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>实时数据集成</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>自动化代码生成</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>智能监控告警</li>
            </ul>
            <button className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition">敬请期待</button>
          </div>
          
          <div className="glass-card rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-4 text-gray-800">风控洞察Agent</h3>
            <p className="text-sm text-gray-500 mb-4">智能风险识别，实时预警监控，保障企业数据安全</p>
            <ul className="text-xs text-gray-500 mb-6 space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>实时风险监控</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>智能行为识别</li>
              <li className="flex items-center"><i className="fa-solid fa-check text-green-500 mr-2"></i>动态风险评估及预警响应</li>
            </ul>
            <button className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition">敬请期待</button>
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-200 py-8 px-8">
        <div className="max-w-[1400px] mx-auto text-center text-gray-500 text-sm">
          © 2026 汽车之家 Data Agent. 保留所有权利.
        </div>
      </footer>
    </div>
  )
}

export default PortalPage