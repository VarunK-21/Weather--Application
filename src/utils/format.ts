export const formatTemperature = (value: number, unit: 'metric' | 'imperial' = 'metric') => {
  if (Number.isNaN(value)) return '--'
  const rounded = Math.round(value)
  return unit === 'metric' ? `${rounded}°C` : `${rounded}°F`
}

export const formatSpeed = (value: number, unit: 'metric' | 'imperial' = 'metric') => {
  if (Number.isNaN(value)) return '--'
  const rounded = Math.round(value)
  return unit === 'metric' ? `${rounded} km/h` : `${rounded} mph`
}

export const formatPercentage = (value: number) => {
  if (Number.isNaN(value)) return '--'
  return `${Math.round(value)}%`
}

export const formatTime = (timestamp: number, timezoneOffsetSeconds: number) => {
  const date = new Date((timestamp + timezoneOffsetSeconds) * 1000)
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export const formatLocalDateTime = (
  timezoneOffsetSeconds: number,
  locale: string | string[] = [],
  options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
  },
) => {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const local = new Date(utc + timezoneOffsetSeconds * 1000)
  return local.toLocaleString(locale, options)
}

export const formatDateLabel = (timestamp: number, timezoneOffsetSeconds = 0) => {
  const adjusted = new Date((timestamp + timezoneOffsetSeconds) * 1000)
  return adjusted.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
}

export const shortDayLabel = (timestamp: number, timezoneOffsetSeconds = 0) => {
  const adjusted = new Date((timestamp + timezoneOffsetSeconds) * 1000)
  return adjusted.toLocaleDateString([], { weekday: 'short' })
}

