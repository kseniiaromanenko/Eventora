import { useQuery } from "@tanstack/react-query";
import { getEventById } from "../api/events";

export function useEvent(eventId: string) {
  return useQuery({
    queryKey: ["events", eventId],
    queryFn: () => getEventById(eventId),
  });
}
