import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelBooking } from "../api/bookings";
import type { Booking, Event } from "../types";

interface CancelBookingVariables {
  booking: Booking;
  event: Event;
}

export function useCancelBooking(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ booking, event }: CancelBookingVariables) =>
      cancelBooking(booking, event),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["bookings", userId],
      });
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });
      queryClient.invalidateQueries({
        queryKey: ["events", variables.event.id],
      });
    },
  });
}
