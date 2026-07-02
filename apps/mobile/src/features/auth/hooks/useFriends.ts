import { useQuery } from "@tanstack/react-query";
import { getFriendsApi } from "../api/friends";

export function useFriends() {
  const { data: friends, isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getFriendsApi,
  });

  return { friends: friends ?? [], isLoading };
}
