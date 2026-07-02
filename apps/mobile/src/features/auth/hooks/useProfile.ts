import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMeApi } from "../api/auth";
import { updateProfileApi } from "../api/users";
import type { ProfileUpdateRequest } from "../types";

export function useProfile() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: getMeApi,
  });

  return { profile, isLoading };
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  const { mutateAsync: updateProfile, isPending: isUpdating } = useMutation({
    mutationFn: (data: ProfileUpdateRequest) => updateProfileApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return { updateProfile, isUpdating };
}
