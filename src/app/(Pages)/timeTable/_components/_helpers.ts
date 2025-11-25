import { differenceInDays, format, isAfter, isBefore, isPast, isSameDay } from "date-fns";
import { ScheduleData, Day } from "@/app/types/studentTimeTable";

export function getOverlappingPeriods(testData:any) {
  const toMinutes = (time:string) => {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };
  
  const overlaps:any[] = [];
  let i = 0
  function grouping () {
      while (i < testData.length) {
          let classData = testData[i]
          let classStartTime = toMinutes(classData.startTime)
          let classEndTime = toMinutes(classData.endTime)
          if (i+1 >= testData.length) {
              overlaps.push([classData])
              break
          }
          let nextClassData = testData[i+1]
          let nextClassStartTime = toMinutes(nextClassData.startTime)
          let nextClassEndTime = toMinutes(nextClassData.endTime)
          let res = [{...classData,subIndex:0,hasChild:false,childIndex:undefined}]
          while (classStartTime < nextClassStartTime && nextClassStartTime < classEndTime) {
              
              res = [...res, nextClassData]
              i = i + 1
              if (i+1 >= testData.length) {
                  i = i + 1
                  break
              }
              classData = testData[i]
              classStartTime = toMinutes(classData.startTime)
              classEndTime = toMinutes(classData.endTime)
              nextClassData = testData[i+1]
              nextClassStartTime = toMinutes(nextClassData.startTime)
              nextClassEndTime = toMinutes(nextClassData.endTime)
          }
          overlaps.push(res)
          i = i + 1
      }
      return overlaps
  }
  return grouping()
    
}

export function getTimeInMinutes(time: string): number {
    const [hour, minute] = time.split(":").map(Number);

    const totalMinutes = hour * 60 + minute;

    return totalMinutes
}

export const handleTimeMarkerPOS = (data:SchoolSchedule) => {
    const time = new Date()
    const currentTimeInMinutes = time.getHours() * 60 + time.getMinutes();
    const schoolStartTime = getTimeInMinutes(data.schoolStartTime)
    const schoolEndTime = getTimeInMinutes(data.schoolEndTime)
    if (currentTimeInMinutes >= schoolEndTime || currentTimeInMinutes <= schoolStartTime ) {
        return (schoolEndTime - schoolStartTime)*1.7
    }
    else {
        return (currentTimeInMinutes - schoolStartTime) * 1.7
    }
}

export function formatDateRange(start: Date | null, end: Date | null): string {
    if (!start || !end) return "";
    const sameYear = start.getFullYear() === end.getFullYear();
    if (sameYear) {
        return `${format(start, 'd MMM')} – ${format(end, 'd MMMM yyyy')}`;
    } else {
        return `${format(start, 'd MMM yyyy')} – ${format(end, 'd MMM yyyy')}`;
    }
}

  
export const orderAllDayEvents = (event:any,weekStartDate:string,weekEndDate:string) => {
    var structured:Record<Day,(any | null)[]> = {
        Monday: [],
        Tuesday: [],
        Wednesday: [],
        Thursday: [],
        Friday: [],
        Saturday: [],
        Sunday: []
      };
  event.map((e:any)=>{
    if (!e.fullDay) return
    if (isBefore(new Date(e.startDate),new Date(weekStartDate))) {
        structured[new Date(weekStartDate).toLocaleString('en-US', { weekday: 'long' }) as Day].push(e)
    }
    else {
        structured[new Date(e.startDate).toLocaleString('en-US', { weekday: 'long' }) as Day].push(e)
    }
  })
  Object.keys(structured).forEach((day:any)=>{
    structured[day as Day] = structured[day as Day].sort((a:any,b:any)=>differenceInDays(new Date(a.startDate),new Date(a.endDate)) - differenceInDays(new Date(b.startDate),new Date(b.endDate)))
  })
  return structured
}   


export const getPreviousEvents = (event:any[],date:Date) => {
    if (date.toLocaleString('en-US', { weekday: 'long' }) === "Monday") return []
    const previousEvents = event.filter((e:any)=>isBefore(new Date(e.startDate),new Date(date)) && isAfter(new Date(e.endDate),new Date(date)))
    return previousEvents
}

