import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export const useDonationRequests = (ngoId?: string, donationId?: string) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: requests, isLoading } = useQuery({
    queryKey: ["donation-requests", ngoId, donationId],
    queryFn: async () => {
      let query = supabase
        .from("donation_requests")
        .select("*, donations(*), ngo_profiles(organization_name)");

      if (ngoId) query = query.eq("ngo_id", ngoId);
      if (donationId) query = query.eq("donation_id", donationId);

      const { data, error } = await query.order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel("donation-requests-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "donation_requests",
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ["donation-requests"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const createRequest = useMutation({
    mutationFn: async (requestData: any) => {
      const { data, error } = await supabase
        .from("donation_requests")
        .insert([requestData])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donation-requests"] });
      toast({ title: "Request submitted successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Error creating request", description: error.message, variant: "destructive" });
    },
  });

  const updateRequest = useMutation({
    mutationFn: async ({ id, ...updateData }: any) => {
      const { data, error } = await supabase
        .from("donation_requests")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donation-requests"] });
      toast({ title: "Request updated successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Error updating request", description: error.message, variant: "destructive" });
    },
  });

  return {
    requests,
    isLoading,
    createRequest,
    updateRequest,
  };
};
