import * as React from 'react';
import { DateCalendar, DateCalendarProps } from '@mui/x-date-pickers/DateCalendar';
import { PickersDay, PickersDayProps } from '@mui/x-date-pickers/PickersDay';
import { addDays, getDay, isBefore, isSameDay, startOfDay, startOfWeek, subDays } from 'date-fns';
import { ScheduleData } from '@/app/types/studentTimeTable';

// Import the CSS module
import styles from './combinedtimetable.module.css'
import { useTimeTableContext } from './_context';

interface CustomPickerDayProps extends PickersDayProps {
  selectedStartDate?: Date | null;
  selectedEndDate?: Date | null;
  isSelected: boolean;
  isHovered: boolean;
}

const isInRange = (day: Date, start: Date | null | undefined, end: Date | null | undefined) => {
  if (!start || !end) return false;
  const normalized = startOfDay(day);
  return normalized >= startOfDay(start) && normalized <= startOfDay(end);
};

function Day(
  props: PickersDayProps & {
    selectedStartDate?: Date | null;
    selectedEndDate?: Date | null;
    hoveredDay?: Date | null;
  },
) {
  const { day, selectedStartDate, selectedEndDate, hoveredDay, outsideCurrentMonth, ...other } = props;

  const today = startOfDay(new Date());
  const isToday = isSameDay(day, today);
  const isPast = isBefore(day, today);
  const isStart = selectedStartDate ? isSameDay(day, selectedStartDate) : false;
  const isEnd = selectedEndDate ? isSameDay(day, selectedEndDate) : false;
  const isSelected = isInRange(day, selectedStartDate, selectedEndDate);

  // You would typically get the theme here if you wanted to pass colors as inline styles or CSS variables
  // const theme = useTheme();

  const dayClassNames = [styles.baseDay];

  if (outsideCurrentMonth) {
    dayClassNames.push(styles.outsideCurrentMonth);
  }
  if (isPast) {
    dayClassNames.push(styles.pastDay);
  }
  if (isSelected) {
    dayClassNames.push(styles.selectedDay);
  }
  if (isStart) {
    dayClassNames.push(styles.startEdge);
  }
  if (isEnd) {
    dayClassNames.push(styles.endEdge);
  }
  if (getDay(day) === 1 && !outsideCurrentMonth) { // Monday
    dayClassNames.push(styles.weekStartRounding);
  }
  if (getDay(day) === 0 && !outsideCurrentMonth) { // Sunday
    dayClassNames.push(styles.weekEndRounding);
  }
  // This is where it gets tricky for `isToday` and dynamic content.
  // You might need an inline style or a more complex class handling.
  // For `isToday`, you'd need to pass a CSS variable for the day number
  // or use a different element inside PickersDay.
  if (isToday) {
    dayClassNames.push(styles.today);
    // You'd need to set a CSS variable for the day number here if using ::before
    // or render a span inside with the number.
  }

  return (
    <PickersDay
    outsideCurrentMonth={false} {...other}
    day={day}
    sx={{ minWidth: '40px', height: '40px' }} // These can still be inline MUI styles
    disableMargin
    selected={false} // PickersDay's own selected prop should usually be false when custom styling
    className={dayClassNames.join(' ')}
    // If you need the --day variable for ::before, you might pass it as an inline style
    style={{ '--day': `"${day.getDate()}"` } as React.CSSProperties}    />
  );
}


export default function WeekPicker( props: DateCalendarProps) {
  const {displayDays, scheduleData, setScheduleData, selectedDate, setSelectedDate} = useTimeTableContext()
  const [hoveredDay, setHoveredDay] = React.useState<Date | null>(null);

  function handleDateSelect(date: Date | null): void {
    if (!date) return;

    let startDate = date;
    let endDate = date;

    switch (displayDays) {
      case 7:
        startDate = startOfWeek(date, { weekStartsOn: 1 });
        endDate = addDays(startDate, 6);
        break;
      case 3:
        startDate = subDays(date, 1);
        endDate = addDays(date, 1);
        break;
      case 1:
      default:
        startDate = startOfDay(date);
        endDate = startDate;
        break;
    }
    setSelectedDate(date);

    setScheduleData({ ...scheduleData, weekStartDate: startDate.toISOString(), weekEndDate: endDate.toISOString() });
  }

  return (
    <DateCalendar
      value={selectedDate}
      sx={{
        transform: 'scale(0.85)',
        transformOrigin: 'top left',
        ...props?.sx,
        '& .MuiDayCalendar-weekContainer': {
          margin: '0px',
        },
        // The border none for non-selected roots needs to be handled via class or override
        "& .MuiPickersDay-root:not(.Mui-selected)": {
          border: "none"
        },
        "& .MuiDayCalendar-weekDayLabel": {
          fontSize:'1rem'
        },
        "& .MuiPickersArrowSwitcher-button": {
          fontSize:'25px',
        },
        "& .MuiPickersArrowSwitcher-spacer": {
         width:'35px'
        }
      }}
      onChange={(newValue) => handleDateSelect(newValue)}
      showDaysOutsideCurrentMonth
      slots={{ day: Day }}
      slotProps={{
        day: (ownerState) =>
          ({
            selectedStartDate: scheduleData.weekStartDate ? new Date(scheduleData.weekStartDate) : null,
            selectedEndDate: scheduleData.weekEndDate ? new Date(scheduleData.weekEndDate) : null,
            hoveredDay,
            onPointerEnter: () => setHoveredDay(ownerState.day),
            onPointerLeave: () => setHoveredDay(null),
          }) as any,
      }}
    />
  );
}