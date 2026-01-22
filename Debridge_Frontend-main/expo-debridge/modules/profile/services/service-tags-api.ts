import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import { extractAxiosError } from "@/utils/extractAxiosError";
import { ServiceTag } from "../types/profile";

export const ServiceTagsApi = {
  getAllTags: async () => {
    log("getAllTags:START");
    try {
      log("getAllTags:GET", { endpoint: ENDPOINTS.getAllServiceTags });
      const res = await api.get<ServiceTag[]>(ENDPOINTS.getAllServiceTags);
      log("getAllTags:SUCCESS returned", res.data?.length);
      return res.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getAllTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to get all service tags");
    }
  },

  searchTags: async (query: string) => {
    log("searchTags:START", { query });
    try {
      log("searchTags:GET", { endpoint: ENDPOINTS.searchTags, query });
      const res = await api.get(ENDPOINTS.searchTags, { params: { query } });
      log("searchTags:SUCCESS", res.data);
      return res.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("searchTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to search service tags");
    }
  },

  getTagById: async (id: string) => {
    log("getTagById:START", { id });
    try {
      log("getTagById:GET", { endpoint: ENDPOINTS.getTagById(id), id });
      const res = await api.get(ENDPOINTS.getTagById(id));
      log("getTagById:SUCCESS", res.data.data);
      return res.data.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getTagById:ERROR", errMsg);
      throw new Error(errMsg || "Failed to get service tag by id");
    }
  },

  // Provider Service Tags
  getProviderTags: async (provider_id?: string) => {
    log("getProviderTags:START");
    try {
      log("getProviderTags:GET", { endpoint: ENDPOINTS.getProviderTags, provider_id });
      type ProviderTagsResponse = {
        provider_id: string;
        service_tag_id: string;
        service_tags: ServiceTag;
        created_at: string;
      }[];

      if (!provider_id) throw new Error("No provider id specified");

      const res = await api.get<ProviderTagsResponse>(
        ENDPOINTS.getProviderTags(provider_id!)
      );

      log("getProviderTags:SUCCESS returned", res.data);
      const serviceTags = res.data.map((tag) => tag.service_tags);
      return serviceTags;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getProviderTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to get provider service tags");
    }
  },

  setProviderTags: async (tagIds: string[]) => {
    log("setProviderTags:START", { tagIds });
    try {
      log("setProviderTags:PUT", {
        endpoint: ENDPOINTS.setProviderTags,
        tagIds,
      });
      const res = await api.put(ENDPOINTS.setProviderTags, { tagIds });
      log("setProviderTags:SUCCESS", res.data);
      return res.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("setProviderTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to set provider service tags");
    }
  },

  addProviderTags: async (tagIds: string[]) => {
    log("addProviderTags:START", { tagIds });
    try {
      log("addProviderTags:POST", {
        endpoint: ENDPOINTS.addProviderTags,
        tagIds,
      });
      const res = await api.post(ENDPOINTS.addProviderTags, { tagIds });
      log("addProviderTags:SUCCESS", res.data);
      return res.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("addProviderTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to add provider service tags");
    }
  },

  removeProviderTags: async (tagIds: string[]) => {
    log("removeProviderTags:START", { tagIds });
    try {
      log("removeProviderTags:POST", {
        endpoint: ENDPOINTS.removeProviderTags,
        tagIds,
      });
      const res = await api.post(ENDPOINTS.removeProviderTags, { tagIds });
      log("removeProviderTags:SUCCESS", res.data);
      return res.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("removeProviderTags:ERROR", errMsg);
      throw new Error(errMsg || "Failed to remove provider service tags");
    }
  },
};
