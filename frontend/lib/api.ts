import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

// CONTACTS
export const getContacts = async () => {
  const res = await api.get("/contacts/");
  return res.data;
};
export const createContact = async (data: any) => {
  const res = await api.post("/contacts/", data);
  return res.data;
};
export const deleteContact = async (id: number) => {
  const res = await api.delete(`/contacts/${id}`);
  return res.data;
};

// TEMPLATES
export const getTemplates = async () => {
  const res = await api.get("/templates/");
  return res.data;
};
export const createTemplate = async (data: any) => {
  const res = await api.post("/templates/", data);
  return res.data;
};
export const deleteTemplate = async (id: string) => {
  const res = await api.delete(`/templates/${id}`);
  return res.data;
};

// CAMPAIGNS
export const getCampaigns = async () => {
  const res = await api.get("/campaigns/");
  return res.data;
};
export const createCampaign = async (data: any) => {
  const res = await api.post("/campaigns/", data);
  return res.data;
};
export const deleteCampaign = async (id: string) => {
  const res = await api.delete(`/campaigns/${id}`);
  return res.data;
};

// REMINDERS
export const getReminders = async () => {
  const res = await api.get("/reminders/");
  return res.data;
};
export const createReminder = async (data: any) => {
  const res = await api.post("/reminders/", data);
  return res.data;
};
export const deleteReminder = async (id: string) => {
  const res = await api.delete(`/reminders/${id}`);
  return res.data;
};

// MESSAGES
export const getMessages = async () => {
  const res = await api.get("/messages/");
  return res.data;
};
export const clearMessages = async () => {
  const res = await api.delete("/messages/");
  return res.data;
};
export const setupFullDemo = async () => {
  const res = await api.post("/demo/");
  return res.data;
};

export default api;
