'use client'

import { XCircle, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react'

export default function WhyHappyAI() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="text-red-600">일반적인 접근</span> vs <span className="text-green-600">맞춤형 솔루션</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              단순 기술 제공을 넘어, 연구 문제에 깊이 파고드는 방법
            </p>
          </div>

          {/* Wrong vs Right Approach */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Wrong Approaches */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl border-2 border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <h3 className="text-2xl font-bold text-red-900">📦 일반적인 접근</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>범용 기술만 제공:</strong> 기관의 고유한 데이터 특성과 연구 문제 간과</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>결과물 중심:</strong> 단순 리포트 전달, 분석 과정에 대한 이해 부족</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>표면적 분석:</strong> 연구 문제의 본질을 파악하지 못한 피상적 접근</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>일회성 서비스:</strong> 기관 내부에 분석 역량이 축적되지 않음</span>
                </li>
              </ul>
            </div>

            {/* Right Approaches */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl border-2 border-green-300">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-green-600" />
                <h3 className="text-2xl font-bold text-green-900">🎯 해피AI의 맞춤형 솔루션</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>데이터 특성 분석:</strong> 기관 고유의 데이터 특성과 연구 문제를 깊이 분석</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>맞춤형 파이프라인:</strong> 최적화된 AI를 입힌 기관별 분석 프로세스 구축</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>문제 중심 접근:</strong> 연구 문제의 본질에 깊이 파고드는 솔루션 설계</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700"><strong>역량 강화 지원:</strong> 교육을 통한 기관 내부 분석 노하우 축적</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Key Differentiators */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              국내 최고 수준의 맞춤형 AI 분석
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                '기관 데이터 특성 분석 → 맞춤형 파이프라인 설계',
                '최적화된 AI 기술 적용 (ChatGPT·LLaMA·BERTopic)',
                '단순 기술 제공 ❌ → 연구 문제에 깊이 파고드는 솔루션 ✅',
                '과학기술정책연구원·삼성전자 등 300건+ 프로젝트 검증',
                '전문가 컨소시엄 팀 운영 + 교육을 통한 역량 강화',
                '고품질 결과물 보장제 (만족하지 않으면 비용 청구 안 함)',
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
