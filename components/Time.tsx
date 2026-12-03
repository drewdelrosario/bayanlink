"use client"

import { useEffect, useState } from "react"


type TimeAgoType = {
  difference: number
}

export type TimeType = {
  timestamp: string
}

function TimeAgo({ difference } : TimeAgoType) {
  const seconds = Math.floor(difference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years >= 1) return `${years} year${years > 1 ? "s" : ""} ago`;
  if (months >= 1) return `${months} month${months > 1 ? "s" : ""} ago`;
  if (weeks >= 1) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  if (days >= 1) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (hours >= 1) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (minutes >= 1) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;

  return "Just now";
}


export default function Time({ timestamp }: TimeType) {
  const [currentDate, setCurrentDate] = useState<null | Date>(null)
  const pastDate = new Date(timestamp);

  useEffect(() => {
    setCurrentDate(new Date());

    const interval = setInterval(() => {
      setCurrentDate(new Date())
    }, 60000)

    return () => clearInterval(interval);
  }, [])

  if (!currentDate) return "Just now";

  const difference = currentDate.getTime() - pastDate.getTime();

  return (
    <TimeAgo difference={difference}/>
  )
}



































// export default function Time({ timestamp }: TimeType) {
//   const [currentDate, setCurrentDate] = useState(new Date())
//   const pastDate = new Date(timestamp);

//   const [milliseconds, setMilliseconds] = useState(currentDate.getTime() - pastDate.getTime())
//   const [seconds, setSeconds] = useState(milliseconds / 1000)
//   const [minutes, setMinutes] = useState(seconds / 60)
//   const [hours, setHours] = useState(minutes / 60)
//   const [days, setDays] = useState(hours / 24)
//   const [weeks, setWeeks] = useState(days / 7)
//   const [months, setMonths] = useState(weeks / 4)

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentDate(new Date())
//       setMilliseconds(currentDate.getTime() - pastDate.getTime())
//       setSeconds(milliseconds / 1000)
//       setMinutes(seconds / 60)
//       setHours(minutes / 60)
//       setSeconds(hours / 24)
//       setMinutes(days / 7)
//       setHours(weeks / 4)
//     }, 5000)

//     return clearInterval(interval);
//   }, [])

//   return (
//     hours
//   )
// }