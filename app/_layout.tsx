import { Redirect, Slot } from "expo-router";

export default function RootLayout() {
  return (
    <>
      {/* Redirect first-time users to login */}
      <Redirect href="/auth/login" />
      <Slot />
    </>
  );
}
