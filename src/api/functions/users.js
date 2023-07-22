import url from '../url';
import requestHttps from '../requestHtpps';
import localStorageService, { USER } from '@/services/localStorageService';

export const login = async (email, password) => {
    try {
        const response = await requestHttps.post(`${url.login}`, {
            email,
            password,
        });
        localStorageService.setItem(USER, JSON.stringify(response.data));
        return response.data;
    } catch (e) {
        console.log(e);
    }
};

export const register = async (name, email, password) => {
    try {
        const response = await requestHttps.post(`${url.register}`, {
            name,
            email,
            password,
        });
        return response.data;
    } catch (e) {
        console.log(e);
    }
};

export const logout = async () => {
    localStorageService.removeItem(USER);
}