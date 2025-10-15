import { Customer } from "../types";
import axiosInstance from "../utils/axiosInstance";

export const getAllCustomers = async () => {
  const response = await axiosInstance.get('/Customer');
  return response.data;
};

export const getCustomerById = async (id: number) => {
  const response = await axiosInstance.get(`/Customer/${id}`);
  return response.data;
};

export const createCustomer = async (customer: Omit<Customer, 'customerId'>) => {
  const response = await axiosInstance.post('/Customer', customer);
  return response.data;
};

export const updateCustomer = async (id: number, customer: Customer) => {
  const response = await axiosInstance.put(`/Customer/${id}`, customer);
  return response.data;
};

export const deleteCustomer = async (id: number) => {
  await axiosInstance.delete(`/Customer/${id}`);
};

export const exportCustomers = async () => {
  const response = await axiosInstance.get('/Customer/export', { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Customers.xlsx');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const importCustomers = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosInstance.post('/Customer/import', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// Generic functions cho các entity khác
export const exportEntity = async (entity: string) => {
  const response = await axiosInstance.get(`/${entity}/export`, { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${entity}s.xlsx`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const importEntity = async (entity: string, file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosInstance.post('/${entity}/import', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};