/**********************************************************************************************************
 * @file        apiHelpers.js 
 * @description Helper Utility, to request for different services (login/register/etc)
 * @team        SheCodes-Hub (MSITM'26 @ McComb School of Business, UT Austin)
 * @created     2025-07-24
 * @version     v1.0.0
 **********************************************************************************************************/
//import { BASE_URL } from './apiConfig';

const defaultHeaders = {
  'Content-Type': 'application/json',
};

export async function postToEndpoint(baseUrl, endpoint, payload) {
  try {
    const url = `${baseUrl}/${endpoint}`;
    console.log("POST request URL:", url);   // ← Added this line
    console.log("Payload:", payload);        // ← Optional: see what data is sent

    const response = await fetch(url, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return { ok: response.ok, data };
  } catch (err) {
    console.error('POST request error:', err);
    return { ok: false, data: { message: 'Network error' } };
  }
}

export async function getFromEndpoint(baseUrl, endpoint, params = {}) {
  try {
    const queryString = new URLSearchParams(params).toString();
    const url = `${baseUrl}/${endpoint}${queryString ? `?${queryString}` : ''}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: defaultHeaders,
    });
    const data = await response.json();
    return { ok: response.ok, data };
  } catch (err) {
    console.error('GET request error:', err);
    return { ok: false, data: { message: 'Network error' } };
  }
}

// Base URLs from environment variables
export const USER_API = process.env.REACT_APP_USER_API;
export const PROJECT_API = process.env.REACT_APP_PROJECT_API;
export const INVENTORY_API = process.env.REACT_APP_INVENTORY_API;