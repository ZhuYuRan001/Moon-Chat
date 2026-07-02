import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptFriendRequestApi,
  getFriendRequestsApi,
  rejectFriendRequestApi,
} from "../api/friends";

export function useFriendRequests() {
  const queryClient = useQueryClient();

  const { data: requests, isLoading } = useQuery({
    queryKey: ["friend-requests"],
    queryFn: getFriendRequestsApi,
  });

  const { mutateAsync: acceptRequest, isPending: isAccepting } = useMutation({
    mutationFn: (requestId: string) => acceptFriendRequestApi(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friend-requests"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
    },
  });

  const { mutateAsync: rejectRequest, isPending: isRejecting } = useMutation({
    mutationFn: (requestId: string) => rejectFriendRequestApi(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friend-requests"] });
    },
  });

  return {
    requests: requests ?? [],
    isLoading,
    acceptRequest,
    isAccepting,
    rejectRequest,
    isRejecting,
  };
}
