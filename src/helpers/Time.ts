/* eslint-disable @typescript-eslint/no-explicit-any */
import moment from 'moment-timezone';

// convert local date time to utc
const convertLocalToUtc = (
  localTimeStamp: any,
  timeZone: string,
  format: string = 'YYYY-MM-DD',
): Date => {
  return new Date(moment.tz(localTimeStamp, timeZone).utc().format(format));
};

export { convertLocalToUtc };
