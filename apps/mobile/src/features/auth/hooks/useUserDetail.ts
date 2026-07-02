import { useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserDetailApi } from "../api/users";
import {
  acceptFriendRequestApi,
  sendFriendRequestApi,
} from "../api/friends";

export function useUserDetail(userId: string) {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => getUserDetailApi(userId),
    enabled: !!userId,
  });

  const { mutateAsync: sendRequest, isPending: isSendingRequest } = useMutation(
    {
      mutationFn: () => sendFriendRequestApi(userId),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["user", userId] });
      },
    }
  );

  const { mutateAsync: acceptRequest, isPending: isAcceptingRequest } =
    useMutation({
      mutationFn: () => acceptFriendRequestApi(userId),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["user", userId] });
        queryClient.invalidateQueries({ queryKey: ["friends"] });
      },
    });

  return {
    user,
    isLoading,
    sendRequest,
    isSendingRequest,
    acceptRequest,
    isAcceptingRequest,
  };
}
