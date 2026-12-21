import { queryClient } from "@/lib/query-client";

export const onSuccessOrder = async () => {
  await Promise.all([
    queryClient.refetchQueries({ queryKey: ["dashboard"] }),
    queryClient.refetchQueries({ queryKey: ["orders"] }),
    queryClient.refetchQueries({ queryKey: ["customers"] }),
    queryClient.refetchQueries({ queryKey: ["catalogs"] }),
    queryClient.refetchQueries({ queryKey: ["products"] }),
  ]);
};
