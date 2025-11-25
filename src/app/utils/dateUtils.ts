
import { enGB } from 'date-fns/locale';
import { format } from 'date-fns';

export const appLocale = enGB;


export const formatDate = (date: Date | string, dateFormat = 'P') => {
  const parsedDate = typeof date === 'string' ? new Date(date) : date;

  if (isNaN(parsedDate.getTime())) {
    console.warn('Invalid date provided:', date);
    return '';
  }

  return format(parsedDate, dateFormat, { locale: enGB });
};
