import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const FIRST_SIGNUP_KEY = 'fisrstsignup' as const;

//RETURNS TRUE IF USE HASN'T ALREADY SIGNED UP BEFORE
export const useFirstSignup = () => useQuery({
  queryKey: [FIRST_SIGNUP_KEY],
  queryFn: async () => {
    const item = await AsyncStorage.getItem(FIRST_SIGNUP_KEY)
    console.log("FIRST SIGNUP QUERY", item)
    return !Boolean(item)
  }
})

//SETS FIRST SIGNED UP TO TRUE ON LOCAL DEVICE
export const useSetFirstSignup = () => {
  const qc = useQueryClient();

  const mut = useMutation({
    mutationKey: [FIRST_SIGNUP_KEY],
    mutationFn: () => AsyncStorage.setItem(FIRST_SIGNUP_KEY, 'true'),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: [FIRST_SIGNUP_KEY] });
    }
  });

  useEffect(() => {
    mut.mutate();
  }, []);

}
