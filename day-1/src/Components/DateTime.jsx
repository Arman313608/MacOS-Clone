import { useEffect, useState } from 'react'

const DateTime = () => {
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000)

    return () => clearInterval(timer)
  }, [])

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const hours = currentDate.getHours()
  const hour = hours % 12 || 12
  const minute = String(currentDate.getMinutes()).padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'

  return (
    <time dateTime={currentDate.toISOString()}>
      {`${weekdays[currentDate.getDay()]}, ${months[currentDate.getMonth()]} ${currentDate.getDate()} ${hour}:${minute} ${period}`}
    </time>
  )
}

export default DateTime