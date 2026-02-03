import { useMemo } from 'react'
import { cn } from '../lib/utils'

const DAYS_IN_WEEK = 7
const WEEKS_TO_SHOW = 26 // 6 months

export default function Heatmap({ activityData = {}, className }) {
    const cells = useMemo(() => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const cells = []
        const totalDays = WEEKS_TO_SHOW * DAYS_IN_WEEK

        // Start from the beginning of the current week
        const startDate = new Date(today)
        startDate.setDate(startDate.getDate() - (totalDays - 1))

        for (let i = 0; i < totalDays; i++) {
            const date = new Date(startDate)
            date.setDate(startDate.getDate() + i)
            const dateStr = date.toISOString().split('T')[0]
            const count = activityData[dateStr] || 0

            cells.push({
                date: dateStr,
                count,
                isToday: dateStr === today.toISOString().split('T')[0],
                isFuture: date > today
            })
        }

        return cells
    }, [activityData])

    const getIntensityClass = (count, isFuture) => {
        if (isFuture) return 'bg-transparent'
        if (count === 0) return 'bg-muted'
        if (count <= 2) return 'bg-success/30'
        if (count <= 4) return 'bg-success/50'
        if (count <= 6) return 'bg-success/70'
        return 'bg-success'
    }

    const months = useMemo(() => {
        const monthLabels = []
        let currentMonth = null

        cells.forEach((cell, index) => {
            const date = new Date(cell.date)
            const month = date.toLocaleString('en-US', { month: 'short' })

            if (month !== currentMonth && index % DAYS_IN_WEEK < 7) {
                monthLabels.push({ month, position: Math.floor(index / DAYS_IN_WEEK) })
                currentMonth = month
            }
        })

        return monthLabels
    }, [cells])

    const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', '']

    return (
        <div className={cn('', className)}>
            <div className="flex gap-1">
                {/* Day labels */}
                <div className="flex flex-col gap-[3px] text-xs text-muted-foreground pr-2">
                    {dayLabels.map((day, i) => (
                        <div key={i} className="h-[10px] leading-[10px]">{day}</div>
                    ))}
                </div>

                {/* Grid */}
                <div className="flex-1 overflow-x-auto">
                    {/* Month labels */}
                    <div className="flex mb-1">
                        {months.map((m, i) => (
                            <div
                                key={i}
                                className="text-xs text-muted-foreground"
                                style={{
                                    marginLeft: i === 0 ? 0 : `${(m.position - (months[i - 1]?.position || 0)) * 13 - 20}px`
                                }}
                            >
                                {m.month}
                            </div>
                        ))}
                    </div>

                    {/* Cells */}
                    <div className="flex gap-[3px]">
                        {Array.from({ length: WEEKS_TO_SHOW }).map((_, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-[3px]">
                                {Array.from({ length: DAYS_IN_WEEK }).map((_, dayIndex) => {
                                    const cellIndex = weekIndex * DAYS_IN_WEEK + dayIndex
                                    const cell = cells[cellIndex]

                                    if (!cell) return null

                                    return (
                                        <div
                                            key={dayIndex}
                                            className={cn(
                                                'w-[10px] h-[10px] rounded-sm heatmap-cell',
                                                getIntensityClass(cell.count, cell.isFuture),
                                                cell.isToday && 'ring-1 ring-foreground/30'
                                            )}
                                            title={`${cell.date}: ${cell.count} activities`}
                                        />
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-2 mt-3 text-xs text-muted-foreground">
                <span>Less</span>
                <div className="flex gap-[3px]">
                    <div className="w-[10px] h-[10px] rounded-sm bg-muted" />
                    <div className="w-[10px] h-[10px] rounded-sm bg-success/30" />
                    <div className="w-[10px] h-[10px] rounded-sm bg-success/50" />
                    <div className="w-[10px] h-[10px] rounded-sm bg-success/70" />
                    <div className="w-[10px] h-[10px] rounded-sm bg-success" />
                </div>
                <span>More</span>
            </div>
        </div>
    )
}
