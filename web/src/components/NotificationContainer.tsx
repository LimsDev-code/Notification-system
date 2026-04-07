import { useState, useCallback } from 'react'
import { useNuiEvent } from '../hooks/useNuiEvent'
import Notification, { NotifData } from './Notification'

let counter = 0

interface IncomingNotif {
    title?: string
    message: string
    type?: 'success' | 'error' | 'info' | 'warning'
    duration?: number
}

export default function NotificationContainer() {
    const [notifs, setNotifs] = useState<NotifData[]>([])

    useNuiEvent<IncomingNotif>('notify', (data) => {
        const notif: NotifData = {
            id: `notif-${++counter}`,
            title: data.title,
            message: data.message,
            type: data.type || 'info',
            duration: data.duration || 5000,
        }

        setNotifs((prev) => {
            const next = [...prev, notif]
            return next.length > 5 ? next.slice(-5) : next
        })
    })

    const handleRemove = useCallback((id: string) => {
        setNotifs((prev) => prev.filter((n) => n.id !== id))
    }, [])

    return (
        <div style={{
            position: 'fixed',
            bottom: '25%',
            left: '1.6%',
            display: 'flex',
            flexDirection: 'column-reverse',
            gap: '6px',
            zIndex: 9999,
            pointerEvents: 'none',
        }}>
            {notifs.map((notif) => (
                <Notification key={notif.id} data={notif} onRemove={handleRemove} />
            ))}
        </div>
    )
}
