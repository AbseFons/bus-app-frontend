import type { Bus, BusPageResponse } from "../types/bus";

const API_URL = "http://localhost:8080/bus";

const username = "admin";
const password = "123456";
const basicAuth = "Basic " + btoa(`${username}:${password}`);

export async function getBuses(page = 0, size = 10): Promise<BusPageResponse> {
  const response = await fetch(`${API_URL}?page=${page}&size=${size}`, {
    method: "GET",
    headers: {
      Authorization: basicAuth,
    },
  });

  if (!response.ok) {
    throw new Error("Error al obtener la lista de buses");
  }

  return response.json();
}

export async function getBusById(id: number): Promise<Bus> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: {
      Authorization: basicAuth,
    },
  });

  if (!response.ok) {
    throw new Error(`Error al obtener el bus con id ${id}`);
  }

  return response.json();
}