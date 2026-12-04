import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SpeakingSession from '@/components/speaking/SpeakingSession'
import { SPEAKING_TOPICS } from '@/data/speaking'

interface Props {
  params: { topic: string }
}

export function generateMetadata({ params }: Props): Metadata {
  const topic = SPEAKING_TOPICS.find(item => item.id === params.topic)
  return { title: topic ? `${topic.title} · IELTS Speaking` : 'Luyện IELTS Speaking · IELTS Tutor' }
}

export default function SpeakingTopicPage({ params }: Props) {
  const topic = SPEAKING_TOPICS.find(item => item.id === params.topic)
  if (!topic) notFound()
  return <SpeakingSession key={topic.id} topic={topic} />
}
