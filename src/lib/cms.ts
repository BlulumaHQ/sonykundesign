import { PostgrestClient } from "@supabase/postgrest-js";

// Public read-only CMS access. Only the query part of supabase-js, so visitors do not download the rest.
export const cms = new PostgrestClient("https://uzdjwpkgldzhnoxjeyrw.supabase.co/rest/v1", {
  headers: { apikey: "sb_publishable_ifsg2zxajGqu19GsJ2X4RQ_KHBHGIvi" },
});
