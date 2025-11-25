// import { useState, useEffect, useCallback } from 'react';
// import { differenceInDays, isBefore } from 'date-fns';
// import { Day } from '@/app/types/studentTimeTable';

// const useAllDayEventLayout = (events:any[],calendarStartDate:string,calendarEndDate:string) => {
//   const [structured,setStructured] = useState<Record<Day,(any | null)[]>>({
//     Monday: [],
//     Tuesday: [],
//     Wednesday: [],
//     Thursday: [],
//     Friday: [],
//     Saturday: [],
//     Sunday: []
//   })
//   const dayToIndex = {
//     Monday: 0,
//     Tuesday: 1,
//     Wednesday: 2,
//     Thursday: 3,
//     Friday: 4,
//     Saturday: 5,
//     Sunday: 7,
//   };

//   const [isEventFullDayRowOccupied, setIsEventFullDayRowOccupied] = useState(() => ({
//     0:0,
//     1:0,
//     2:0,
//     3:0,
//     4:0,
//     5:0,
//     6:0,
//     currentIndex: 0,
//     maxIndex: 0,
//   }));

//   const [allDayEventPadding,setAllDayEventPadding] = useState<{[key:string]:number}>({})
//   const [allDayRowHeight, setAllDayRowHeight] = useState(0);

//   useEffect(() => {
//     const calculatedHeight = isEventFullDayRowOccupied.maxIndex * 20 + 2.5;
//     if (allDayRowHeight < calculatedHeight) {
//       setAllDayRowHeight(calculatedHeight);
//     }
//   }, [isEventFullDayRowOccupied.maxIndex]);
//   events.map((e:any)=>{
//     if (!e.fullDay) return
//     if (isBefore(new Date(e.startDate),new Date(calendarStartDate))) {
//         setStructured({...structured,[new Date(calendarStartDate).toLocaleString('en-US', { weekday: 'long' }) as Day]: [...structured[new Date(calendarStartDate).toLocaleString('en-US', { weekday: 'long' }) as Day], e]})
//     }
//     else {
//         setStructured({...structured,[new Date(e.startDate).toLocaleString('en-US', { weekday: 'long' }) as Day]: [...structured[new Date(e.startDate).toLocaleString('en-US', { weekday: 'long' }) as Day], e]})
//     }
//   })
//   Object.keys(structured).forEach((day:any)=>{
//     structured[day as Day] = structured[day as Day].sort((a:any,b:any)=>differenceInDays(new Date(a.startDate),new Date(a.endDate)) - differenceInDays(new Date(b.startDate),new Date(b.endDate)))
//   })

//   const addEventPadding = useCallback(
//     (event:any, eventIndex:number, dayIndex:number, currentDate:Date) => {
//       let padding = 0;

//       let currentOccupiedState = { ...isEventFullDayRowOccupied };

//       if (dayIndex === 0) {
//         currentOccupiedState.currentIndex = eventIndex + 1;
//         currentOccupiedState[eventIndex as keyof typeof isEventFullDayRowOccupied] = dayIndex + 1 + differenceInDays(new Date(event.endDate), currentDate);
//         currentOccupiedState.maxIndex = Math.max(eventIndex + 1, currentOccupiedState.maxIndex);
//         setIsEventFullDayRowOccupied(currentOccupiedState);
//         setAllDayEventPadding({...allDayEventPadding,[event.id]:eventIndex*20})
//         return
//       }

//       for (let i = currentOccupiedState.currentIndex; i < 6; i++) {
//         if (currentOccupiedState[i as keyof typeof isEventFullDayRowOccupied] && currentOccupiedState[i as keyof typeof isEventFullDayRowOccupied] >= dayIndex + 1) {
//           padding += 1;
//         } else {
//           currentOccupiedState.currentIndex = i + 1;
//           break;
//         }
//       }

//       currentOccupiedState[eventIndex as keyof typeof isEventFullDayRowOccupied] = dayIndex + 1 + differenceInDays(new Date(event.endDate), currentDate);
//       currentOccupiedState.maxIndex = Math.max(padding, currentOccupiedState.maxIndex);

//       setIsEventFullDayRowOccupied(currentOccupiedState);
//       setAllDayEventPadding({...allDayEventPadding,[event.id]:padding})
//       return
//     },
//     [isEventFullDayRowOccupied]
//   );

//   Object.keys(structured).forEach((day) => {
//     structured[day as Day].map((event,eventIndex)=>{
//       addEventPadding(event, eventIndex, dayToIndex[day as Day], new Date(event.startDate));
//     })
//   });

//   return { allDayRowHeight, allDayEventPadding };
// };

// export default useAllDayEventLayout;


import { useState, useEffect, useCallback } from 'react';
import { differenceInDays, isBefore, min } from 'date-fns';
import { Day } from '@/app/types/studentTimeTable';

const dayToIndex: Record<Day, number> = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
  Saturday: 5,
  Sunday: 6,
};

const useAllDayEventLayout = (
  events: any[],
  calendarStartDate: string,
  calendarEndDate: string
) => {
  const [structured, setStructured] = useState<Record<Day, (any | null)[]>>({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
  });

  const [isEventFullDayRowOccupied, setIsEventFullDayRowOccupied] = useState(() => ({
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    maxIndex: 0,
  }));

  const [allDayEventPadding, setAllDayEventPadding] = useState<{ [key: string]: number }>({});
  const [allDayRowHeight, setAllDayRowHeight] = useState(0);

  useEffect(() => {
    const newStructured: Record<Day, (any | null)[]> = {
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
      Saturday: [],
      Sunday: [],
    };

    events.forEach((e: any) => {
      if (!e.fullDay) return;

      const targetDate = isBefore(new Date(e.startDate), new Date(calendarStartDate))
        ? new Date(calendarStartDate)
        : new Date(e.startDate);

      const day = targetDate.toLocaleString('en-US', { weekday: 'long' }) as Day;

      newStructured[day].push(e);
    });

    Object.keys(newStructured).forEach((day) => {
      newStructured[day as Day].sort((a: any, b: any) => {
        return (
          differenceInDays(new Date(a.startDate), new Date(a.endDate)) -
          differenceInDays(new Date(b.startDate), new Date(b.endDate))
        );
      });
    });

    setStructured(newStructured);
  }, [events, calendarStartDate]);

  useEffect(() => {
    const occupiedState = {
      0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0,
      currentIndex: 0,
      maxIndex: 0,
    };
    const newPadding: { [key: string]: number } = {};

    Object.keys(structured).forEach((day) => {
      const dayIndex = dayToIndex[day as Day];
      structured[day as Day].forEach((event, eventIndex) => {
        const currentDate = new Date(event.startDate);
        let padding = 0;
        if (dayIndex === 0) {
          occupiedState.currentIndex = eventIndex + 1;
          occupiedState[eventIndex as keyof typeof occupiedState] = dayIndex + differenceInDays(new Date(event.endDate), new Date(calendarStartDate));
          occupiedState.maxIndex = Math.max(eventIndex, occupiedState.maxIndex);
          newPadding[event.id] = eventIndex * 20;
          return;
        }

        for (let i = 0; i < 6; i++) {
          if (
            occupiedState[i as keyof typeof occupiedState] &&
            occupiedState[i as keyof typeof occupiedState] >= dayIndex
          ) {
            padding += 1;
          } else {
            break;
          }
        }

        occupiedState[padding + eventIndex as keyof typeof occupiedState] = dayIndex + differenceInDays(new Date(event.endDate), currentDate);
        occupiedState.maxIndex = Math.max(padding, occupiedState.maxIndex);
        newPadding[event.id] = padding*20;
      });
    });

    setIsEventFullDayRowOccupied(occupiedState);
    setAllDayEventPadding(newPadding);
  }, [structured]);

  useEffect(() => {
    const calculatedHeight = (isEventFullDayRowOccupied.maxIndex + 1) * 20 + 2.5;
    if (allDayRowHeight < calculatedHeight) {
      setAllDayRowHeight(calculatedHeight);
    }
  }, [isEventFullDayRowOccupied.maxIndex]);
  console.log(allDayEventPadding)
  return {structured, allDayRowHeight, allDayEventPadding };
};

export default useAllDayEventLayout;
