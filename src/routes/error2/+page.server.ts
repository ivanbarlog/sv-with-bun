import { resolve } from "$app/paths";
import { redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions = {
  default: async () => {
    redirect(303, resolve("/"));
  },
} satisfies Actions;
