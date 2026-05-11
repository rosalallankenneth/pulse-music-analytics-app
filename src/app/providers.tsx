"use client";

import { SessionProvider } from "next-auth/react";
import { MantineProvider, createTheme } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Notifications } from "@mantine/notifications";
import { useState } from "react";

const theme = createTheme({
  primaryColor: "violet",
  defaultRadius: "md",
});

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <MantineProvider
          theme={theme}
          defaultColorScheme="dark"
        >
          <Notifications />
          {children}
        </MantineProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}