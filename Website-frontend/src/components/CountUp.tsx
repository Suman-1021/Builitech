import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  end: number
  duration?: number
  suffix?: string
  started?: boolean
  className?: string
}

export default function CountUp({ end, duration = 1500, suffix = '', started = false, className = '' }: CountUpProps) {
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!started) return
    if (startedRef.current) return
    startedRef.current = true

    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setValue(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(step)
      else setValue(end)
    }
    requestAnimationFrame(step)
  }, [started, end, duration])

  return (
    <div className={className}>
      {value}
      {suffix}
    </div>
  )
}
