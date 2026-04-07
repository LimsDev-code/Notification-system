import { useState, useEffect, useRef } from 'react'

export interface NotifData {
    id: string
    title?: string
    message: string
    type: 'success' | 'error' | 'info' | 'warning'
    duration: number
}

function TypeIcon({ type }: { type: string }) {
    const s = { width: 22, height: 22, flexShrink: 0 } as React.CSSProperties
    const c = '#fff'
    if (type === 'success') return (
        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    )
    if (type === 'error') return (
        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
        </svg>
    )
    if (type === 'warning') return (
        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    )
    return (
        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
    )
}

interface Props {
    data: NotifData
    onRemove: (id: string) => void
}

export default function Notification({ data, onRemove }: Props) {
    const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter')
    const [progress, setProgress] = useState(100)
    const timerRef = useRef<ReturnType<typeof setTimeout>>()
    const startRef = useRef(0)
    const rafRef = useRef(0)

    useEffect(() => {
        requestAnimationFrame(() => setPhase('visible'))

        startRef.current = Date.now()
        const tick = () => {
            const elapsed = Date.now() - startRef.current
            const pct = Math.max(0, 100 - (elapsed / data.duration) * 100)
            setProgress(pct)
            if (pct > 0) rafRef.current = requestAnimationFrame(tick)
        }
        rafRef.current = requestAnimationFrame(tick)

        timerRef.current = setTimeout(() => {
            setPhase('exit')
            setTimeout(() => onRemove(data.id), 350)
        }, data.duration)

        return () => {
            clearTimeout(timerRef.current)
            cancelAnimationFrame(rafRef.current)
        }
    }, [data.id, data.duration, onRemove])

    return (
        <div
            style={{
                width: '320px',
                opacity: phase === 'visible' ? 1 : 0,
                transform: phase === 'enter' ? 'translateY(8px)' : phase === 'exit' ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)',
                pointerEvents: 'auto',
                cursor: 'pointer',
                position: 'relative',
                background: 'rgba(30, 30, 30, 0.85)',
                borderRadius: '14px',
                padding: '12px 16px 16px 16px',
                fontFamily: "'Inter', sans-serif",
                border: '1.5px solid rgba(255, 255, 255, 0.1)',
            }}
            onClick={() => {
                clearTimeout(timerRef.current)
                cancelAnimationFrame(rafRef.current)
                setPhase('exit')
                setTimeout(() => onRemove(data.id), 350)
            }}
        >
            <div style={{
                position: 'absolute',
                bottom: '6px',
                left: '16px',
                right: '16px',
                height: '3px',
                borderRadius: '3px',
                background: 'rgba(255, 255, 255, 0.06)',
            }}>
                <div style={{
                    height: '100%',
                    width: `${progress}%`,
                    borderRadius: '3px',
                    background: 'rgba(255, 255, 255, 0.25)',
                    transition: 'width 0.05s linear',
                }} />
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
            }}>
                <TypeIcon type={data.type} />

                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#ffffff',
                        lineHeight: '1',
                        marginBottom: '4px',
                    }}>
                        {data.title || data.type.charAt(0).toUpperCase() + data.type.slice(1)}
                    </div>
                    <div style={{
                        fontSize: '11px',
                        fontWeight: 400,
                        color: 'rgba(255, 255, 255, 0.4)',
                        lineHeight: '1.35',
                    }}>
                        {data.message}
                    </div>
                </div>
            </div>
        </div>
    )
}
