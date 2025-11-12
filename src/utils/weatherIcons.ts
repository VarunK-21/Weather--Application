const conditionIconMap: Record<string, string> = {
  thunderstorm: 'thunderstorm',
  drizzle: 'rainy',
  rain: 'rainy',
  snow: 'weather_snowy',
  mist: 'foggy',
  smoke: 'foggy',
  haze: 'foggy',
  dust: 'air',
  fog: 'foggy',
  sand: 'air',
  ash: 'air',
  squall: 'air',
  tornado: 'hurricane',
  clear: 'sunny',
  clouds: 'cloudy',
  fewClouds: 'partly_cloudy_day',
  scatteredClouds: 'cloud',
  brokenClouds: 'cloudy',
  default: 'partly_cloudy_day',
}

export function getWeatherIcon(condition: string, isDaytime = true) {
  if (!condition) {
    return conditionIconMap.default
  }

  const normalized = condition.toLowerCase()

  if (normalized.includes('thunder')) return conditionIconMap.thunderstorm
  if (normalized.includes('drizzle')) return conditionIconMap.drizzle
  if (normalized.includes('rain')) return conditionIconMap.rain
  if (normalized.includes('snow')) return conditionIconMap.snow
  if (normalized.includes('mist') || normalized.includes('fog')) return conditionIconMap.fog
  if (normalized.includes('haze') || normalized.includes('smoke') || normalized.includes('dust')) {
    return conditionIconMap.haze
  }
  if (normalized.includes('tornado')) return conditionIconMap.tornado

  if (normalized.includes('clear')) {
    return isDaytime ? conditionIconMap.clear : 'clear_night'
  }

  if (normalized.includes('few')) return conditionIconMap.fewClouds
  if (normalized.includes('scattered')) return conditionIconMap.scatteredClouds
  if (normalized.includes('broken')) return conditionIconMap.brokenClouds
  if (normalized.includes('cloud')) return conditionIconMap.clouds

  return conditionIconMap.default
}

