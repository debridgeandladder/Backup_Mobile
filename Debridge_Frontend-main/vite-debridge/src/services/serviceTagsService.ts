import { ServiceTag } from '../types';
import apiClient from './api';
import endpoints from './endpoints';

export const serviceTagsService = {
  listTags() {
    return apiClient.get<ServiceTag[]>(endpoints.serviceTags.getAllTags).then((res) => res.data);
  },
  createTag(payload: Partial<ServiceTag>) {
    return apiClient.post<ServiceTag>(endpoints.serviceTags.createTag, payload).then((res) => res.data);
  },
  updateTag(id: string, updates: Partial<ServiceTag>) {
    return apiClient.patch<ServiceTag>(endpoints.serviceTags.updateTag(id), updates).then((res) => res.data);
  },
  deleteTag(id: string) {
    return apiClient.delete<void>(endpoints.serviceTags.deleteTag(id)).then((res) => res.data);
  },
  getProviderTags(id: string) {
    return apiClient.get(endpoints.serviceTags.getProviderTags(id)).then((res) => res.data);
  },

}; 
