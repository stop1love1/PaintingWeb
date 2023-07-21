import axios from 'axios';
import localStorageService, { USER } from '@/services/localStorageService';
// import url from './url';

const baseURL = 'http://127.0.0.1:8000';

export const GET = 'GET';
export const PUT = 'PUT';
export const POST = 'POST';
export const PATCH = 'PATCH';
export const DELETE = 'DELETE';
const requestHttps = axios.create({
    baseURL: baseURL,
    timeout: 60 * 1000,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});
export const request = async (action, path, data) => {
    const accessToken = JSON.parse(localStorageService.getItem(USER) || '').access_token;
    let req = axios.create({
        baseURL: baseURL,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        timeout: 30 * 1000,
    });
    switch (action) {
        case GET:
            return await req.get(path);
        case PUT:
            return await req.put(path, data);
        case POST:
            return await req.post(path, data);
        case PATCH:
            return await req.patch(path, data);
        case DELETE:
            return await req.delete(path);
        default:
            console.error('Invalid action: ', action);
            return null;
    }
};

export default requestHttps;
