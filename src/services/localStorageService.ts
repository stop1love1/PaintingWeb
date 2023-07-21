import { encodeBase64, decodeBase64 } from '../utils/helpers';
const localStorageService = {
    setItem(key, value) {
        localStorage.setItem(encodeBase64(key), encodeBase64(value));
    },
    getItem(key) {
        return decodeBase64(localStorage.getItem(encodeBase64(key)) || '');
    },
    removeItem(key) {
        localStorage.removeItem(encodeBase64(key));
    },
    clear() {
        localStorage.clear();
    },
};
export default localStorageService;

export const USER = 'user';
export const THEME = 'theme';
