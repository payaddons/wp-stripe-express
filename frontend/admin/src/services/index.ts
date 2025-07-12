import axios from './axios';
import { ISetting, IPlaidSetting, IElement, IPayment } from '../types';

export const getSetting = async () : Promise<ISetting> => {
  return await axios.get('setting/stripe') as any;
}

export const saveSetting = async (setting: ISetting) => {
  await axios.post('setting/stripe', setting);
}

export const getPlaidSetting = async () : Promise<IPlaidSetting> => {
  return await axios.get('setting/plaid') as any;
}

export const savePlaidSetting = async (setting: IPlaidSetting) => {
  await axios.post('setting/plaid', setting);
}

export const getElementList = async (): Promise<{ list: IElement[]}> => {
  return await axios.get('element') as any;
}

export const getEmails = async (): Promise<any> => {
  return await axios.get('email');
}

export const getEmailSetting = async (): Promise<any> => {
  return await axios.get(`email/setting`);
}

export const saveEmailSetting = async (setting: any) => {
  return await axios.post('email/setting', setting);
}

export const getEmail = async (id): Promise<any> => {
  return await axios.get(`email/${id}`);
}

export const sendTestEmail = async (id, sendTo) => {
  return await axios.get(`email/test?id=${id}&to=${sendTo}`);
}

export const saveEmail = async (email: any) => {
  return await axios.post(`email/${email.id}`, email);
}

export const getElement = async (id: string) => {
  return await axios.get(`element/${id}`);
}

export const createElement = async (element: IElement) => {
  return await axios.post('element', element);
}

export const updateElement = async (element: IElement) => {
  return await axios.put(`element/${element.id}`, element);
}

export const deleteElement = async (id: string) => {
  return await axios.del(`element/${id}`);
}

export const getPaymentList = async (params: { pageSize?: number, startingAfter?: string, endingBefore?: string }): Promise<{ 
  list: IPayment[],
  total: number,
}> => {
  let paramsUrl = '';
  if(params?.pageSize) paramsUrl += '&page_size=' + params.pageSize;
  if(params?.startingAfter) paramsUrl += '&starting_after=' + params.startingAfter;
  if(params?.endingBefore) paramsUrl += '&ending_before=' + params.endingBefore;
  return await axios.get(`stripe/get-payments?${paramsUrl}`) as any;
}

export const getPriceList = async (): Promise<{ list: IPayment[]}> => {
  return await axios.get('stripe/get-prices') as any;
}

export const getPaymentLink = async (elementId: string): Promise<{ url: string}> => {
  return await axios.get(`stripe/generate-payment-link/${elementId}`) as any;
}

export const getLogs = async (): Promise<{ list: any[]}> => {
  return await axios.get('system/logs') as any;
}

export const getLog = async (name: string): Promise<{ content: string}> => {
  return await axios.get(`system/logs/${name}`) as any;
}

export const createDemoPage = async (page): Promise<string> => {
  return await axios.post('system/demo/create-demo-page', page) as any;
}

const DEMO_API = 'https://demo-api.itstripe.com/api';

export const fetchDemo = async (plan = 1) => {
  const url = `${DEMO_API}/fetch/demo/${plan}`;
  return await axios.get(url) as any;
}

export const generateDemoPage = async ({ elements, role }) => {
  const url = `${DEMO_API}/generate/demo/`;
  return await axios.post(url, { elements, role }) as any;
}