'use client'

import { useState, useEffect, useRef } from 'react'
import { timelineData, type TimelineEvent } from '@/data/timeline'

function Badge({ type }: { type: TimelineEvent['type'] }) {
  const labels = {
    event: 'Evento',
    'prediction-wrong': 'Predicción Fallida',
    'prediction-partial': 'Predicción Matizada',
    reality: 'Realidad',
  }
  const classes = {
    event: 'badge-neutral',
    'prediction-wrong': 'badge-wrong',
    'prediction-partial': 'bg-gradient-to-r from-yellow-500 to-amber-600',
    reality: 'badge-right',
  }
  return (
    <span
      className={`${classes[type]} text-xs font-bold px-3 py-1 rounded-full text-white uppercase tracking-wider`}
    >
      {labels[type]}
    </span>
  )
}

function QuoteIcon() {
  return (
    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  )
}

function TimelineCard({ event, index }: { event: TimelineEvent; index: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isLeft = index % 2 === 0

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const dotColor =
    event.type === 'prediction-wrong'
      ? 'border-red-500 bg-red-950'
      : event.type === 'reality'
      ? 'border-emerald-500 bg-emerald-950'
      : event.type === 'prediction-partial'
      ? 'border-amber-500 bg-amber-950'
      : 'border-indigo-500 bg-indigo-950'

  const glowClass =
    event.type === 'prediction-wrong'
      ? 'glow-red'
      : event.type === 'reality'
      ? 'glow-green'
      : 'glow-purple'

  const borderColor =
    event.type === 'prediction-wrong'
      ? 'border-red-500/30'
      : event.type === 'reality'
      ? 'border-emerald-500/30'
      : event.type === 'prediction-partial'
      ? 'border-amber-500/30'
      : 'border-indigo-500/30'

  return (
    <div ref={ref} className="relative mb-16 md:mb-24">
      <div className={`timeline-dot ${dotColor} ${glowClass}`} />

      <div
        className={`md:w-[calc(50%-40px)] ${
          isLeft ? 'md:mr-auto md:pr-0' : 'md:ml-auto md:pl-0'
        } pl-12 md:pl-0 ${
          visible ? 'animate-fade-in' : 'opacity-0'
        }`}
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        <div
          className={`bg-gray-900/80 backdrop-blur-sm border ${borderColor} rounded-2xl p-6 card-hover`}
        >
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-sm font-mono text-gray-400">{event.date}</span>
            <Badge type={event.type} />
          </div>

          <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
          <p className="text-gray-300 leading-relaxed mb-4">{event.description}</p>

          {event.quote && (
            <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-4 mt-4">
              <div className="flex items-start gap-3">
                <QuoteIcon />
                <div>
                  <p className="text-gray-200 italic">&quot;{event.quote}&quot;</p>
                  {event.person && (
                    <p className="text-sm text-gray-400 mt-2">
                      — <span className="text-white font-medium">{event.person}</span>
                      {event.role && event.company && (
                        <span>
                          , {event.role} de{' '}
                          <span className="text-indigo-400">{event.company}</span>
                        </span>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Timeline() {
  return (
    <div className="relative">
      <div className="timeline-line" />
      {timelineData.map((event, i) => (
        <TimelineCard key={i} event={event} index={i} />
      ))}
    </div>
  )
}
