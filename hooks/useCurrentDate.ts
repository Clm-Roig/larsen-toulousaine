import { useEffect, useState } from "react";

export function useCurrentDate(): Date | null {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
  }, []);

  return date;
}
