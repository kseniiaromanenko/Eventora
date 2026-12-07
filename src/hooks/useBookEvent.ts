import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBooking } from "../api/bookings";
import type { Event } from "../types";

interface BookEventVariables {
  event: Event;
  userId: string;
}

export function useBookEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ event, userId }: BookEventVariables) =>
      createBooking(event, userId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });

      queryClient.invalidateQueries({
        queryKey: ["events", variables.event.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["bookings", variables.userId],
      });
    },
  });
}
