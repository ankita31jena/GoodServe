import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export const useDonations = (restaurantId?: string) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: donations, isLoading } = useQuery({
    queryKey: ["donations", restaurantId],
    queryFn: async () => {
      let query = supabase.from("donations").select("*, restaurant_profiles(restaurant_name)");
      
      if (restaurantId) {
        query = query.eq("restaurant_id", restaurantId);
      }

      const { data, error } = await query.order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel("donations-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "donations",
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ["donations"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const createDonation = useMutation({
    mutationFn: async (donationData: any) => {
      const { data, error } = await supabase
        .from("donations")
        .insert([donationData])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donations"] });
      toast({ title: "Donation created successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Error creating donation", description: error.message, variant: "destructive" });
    },
  });

  const updateDonation = useMutation({
    mutationFn: async ({ id, ...updateData }: any) => {
      const { data, error } = await supabase
        .from("donations")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donations"] });
      toast({ title: "Donation updated successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Error updating donation", description: error.message, variant: "destructive" });
    },
  });

  return {
    donations,
    isLoading,
    createDonation,
    updateDonation,
  };
};
