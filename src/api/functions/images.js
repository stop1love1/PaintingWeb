import url from '../url';
import requestHttps from '../requestHtpps';
export const getImages = async (page = 1, size = 24) => {
    try {
        const response = await requestHttps.get(`${url.pictures}?page=${page}&page_size=${size}`);
        console.log(response.data);
        return response.data;
    } catch (e) {
        console.log(e);
    }
};

export const getRecentImages = async (page = 1, size = 24) => {
    try {
        const response = await requestHttps.get(`${url.pictures}?page=${page}&page_size=${size}`);
        console.log(response.data);
        return response.data;
    } catch (e) {
        console.log(e);
    }
};

export const getTags = async () => {
    try {
        const response = await requestHttps.get(`${url.categories}`);
        console.log(response.data);
        return response.data.results;
    } catch (e) {
        console.log(e);
    }
};
