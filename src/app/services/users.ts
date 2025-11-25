import { HttpClient } from "../lib/httpClient";


export type Geo = {
  lat: string;
  lng: string;
};

export type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
};

export type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
};


const apiClient = new HttpClient("https://jsonplaceholder.typicode.com");

export async function fetchUsers() {
  const { data, error } = await apiClient.get<User[]>();

  if (error) {
    console.error("Error fetching posts:", error);
    return null;
  }

  return data;
}