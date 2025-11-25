import { useRef } from 'react';
import { HttpClient,DefaultHttpClientObj } from '../lib/httpClient';

export default function useHttpClient() {
  const httpClientRef = useRef<HttpClient>(DefaultHttpClientObj);
  const retry = 1
  const retryDelayMs = 1000

  const getClient = () => {
    if (!httpClientRef.current) {
      httpClientRef.current = new HttpClient();
    }
    return httpClientRef.current;
  };

  const retryRequest = async (fn: () => Promise<any>, retriesLeft:number = retry) => {
      await new Promise(res => setTimeout(res, retryDelayMs));
      const {data, error} = await fn();
      if (data) return {data, error}
      if (error) {
      if (retriesLeft <= 1) throw error;

      await new Promise(res => setTimeout(res, retryDelayMs));
      return retryRequest(fn, retriesLeft - 1);
    }
  }

  const get = async (payload: any) => {
    try {
      const client = getClient();
      const result = await retryRequest(() => client.post(payload));
      return result;
    } catch (e) {
      console.error('GET error:', e);
      return { data: null, error: e };
    }
  };

  const post = async (payload: any) => {
    try {
      const client = getClient();
      const result = await retryRequest(() => client.post(payload));
      console.log(result)
      return result;
    } catch (e) {
      console.error('POST error:', e);
      throw e;
    }
  };

  const put = async (payload: any) => {
    try {
      const client = getClient();
      const result = await retryRequest(() => client.put(payload));
      return result;
    } catch (e) {
      console.error('PUT error:', e);
      return { data: null, error: e };
    }
  };

  const del = async (payload: any) => {
  try {
    const client = getClient();
    const result = await retryRequest(() => client.post(payload));
    return result;
  } catch (e) {
    console.error('DELETE error:', e);
    return { data: null, error: e };
  }
};

  const upload = async (payload: any) => {
    try {
      const client = getClient();
      const result = await retryRequest(() => client.upload(payload));
      return result;
    } catch (e) {
      console.error('File(s) upload error:', e);
      return { data: null, error: e };
    }
  };


  return { get, post, put, del, upload };
}
