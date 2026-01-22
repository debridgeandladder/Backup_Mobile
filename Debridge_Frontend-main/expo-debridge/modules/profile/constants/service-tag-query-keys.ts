// Service tag query keys for profile module
export const SERVICE_TAG_QUERY_KEYS = {
  all: ["serviceTags", "all"],
  search: (query: string) => ["serviceTags", "search", query],
  byId: (id: string) => ["serviceTags", "byId", id],
  // Provider service tags
  providerTags: ["serviceTags", "provider"],
  providerTagsAdd: ["serviceTags", "provider", "add"],
  providerTagsRemove: ["serviceTags", "provider", "remove"],
  providerTagsSet: ["serviceTags", "provider", "set"],
};
