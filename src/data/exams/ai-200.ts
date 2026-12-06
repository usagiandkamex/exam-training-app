import type { Exam } from '../../lib/exam.ts'
import containers from './ai-200/containers.ts'
import data from './ai-200/data.ts'
import integration from './ai-200/integration.ts'
import securityMonitoring from './ai-200/security-monitoring.ts'

const ai200: Exam = {
  id: 'ai-200',
  title: 'AI-200: Azure での AI クラウド ソリューションの開発',
  language: 'ja-JP',
  description: '2026年12月6日に再確認した日本語の公式学習ガイドに基づく、日本語の独自問題600問です。日本語ガイド本文に改訂日・適用日の明記はありません。日本語ガイドのデータ管理分野は25〜30%ですが、英語の公式ガイド（/ab-200）は2026年10月7日現在として概要30〜35%、詳細25〜30%と記載し、変更履歴に比率増加があります。日本語試験への適用版は未確認です。収録比率30%は両方の範囲に含まれます。非公式の学習用問題集で、本番の問題・形式・難易度を再現するものではありません。40〜60問はMicrosoft認定試験全般の目安であり、AI-200の固定問題数ではありません。',
  kind: 'certification',
  authorship: 'original',
  officialHosts: ['learn.microsoft.com'],
  blueprint: {
    url: 'https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/ai-200',
    reviewedOn: '2026-12-06',
    questionCount: { min: 40, max: 60 },
  },
  usageReview: {
    url: 'https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement',
    reviewedOn: '2026-12-06',
    notes: '受験者契約、試験セキュリティポリシー（https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies）、Microsoft Learn利用条件（https://learn.microsoft.com/en-us/legal/termsofuse）を確認。実際の試験・公式練習問題・ダンプは取得・転載・翻訳せず、公開技術資料の事実を根拠に問題・選択肢・解説を独自作成する。資料本文・図表・ロゴは転載しない。人による内容・権利レビューはマージ前に別途必要で、自動検証は代替しない。2026-12-06に日本語と英語の公式 /ai-200 ガイド本文を再確認し、どちらもデータ管理分野を概要・詳細とも25〜30%とするが、改訂日・適用日の記載はない。一方、英語の公式 https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-200 は2026年10月7日現在として概要30〜35%、詳細25〜30%、変更履歴に比率増加と記載する。日本語試験への適用版は未確認のため、問題比率は両範囲に含まれる30%（180/600問）を維持する。問題数40〜60問の根拠は https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience （確認日：2026-12-06）にあるMicrosoft認定試験全般の一般目安で、AI-200固有の確定値・上限ではない。収録数の計画には目安の上限60問を使用。',
  },
  domains: [
    { id: 'containers', name: 'Azure でコンテナー化されたソリューションを開発する', weight: { min: 20, max: 25 } },
    { id: 'data', name: 'Azure データ管理サービスを使用して AI ソリューションを開発する', weight: { min: 25, max: 30 } },
    { id: 'integration', name: 'Azure サービスに接続して使用する', weight: { min: 20, max: 25 } },
    { id: 'security-monitoring', name: 'Azure ソリューションのセキュリティ保護、監視、トラブルシューティング', weight: { min: 20, max: 25 } },
  ],
  questions: [...containers, ...data, ...integration, ...securityMonitoring],
}

export default ai200
