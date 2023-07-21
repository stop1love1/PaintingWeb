export const isValidImageUrl = (url) => {
    const supportedFormats = ['.jpg', '.jpeg', '.png', '.ico', '.svg', '.gif'];
    const lowercasedUrl = url.toLowerCase();
    const extension = lowercasedUrl.substring(lowercasedUrl.lastIndexOf('.'));
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return supportedFormats.includes(extension);
    }
};

export const isValidImageFile = (file) => {
    const allowedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/svg', 'image/jpg', 'image/ico'];
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'ico', 'svg', 'gif'];
    if (file instanceof File) {
        return (
            allowedFormats.includes(file.type) || allowedExtensions.includes(file.name.split('.').pop().toLowerCase())
        );
    }
    return false;
};

export const getCurrentDateTime = () => {
    const currentDate = new Date();
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const year = currentDate.getFullYear();
    const hours = String(currentDate.getHours()).padStart(2, '0');
    const minutes = String(currentDate.getMinutes()).padStart(2, '0');
    const seconds = String(currentDate.getSeconds()).padStart(2, '0');
    const dateTimeString = `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
    return dateTimeString;
};

export const randomNumber = (from, to) => {
    return Math.floor(Math.random() * (to - from + 1) + from);
};

export const randomImage = (images) => {
    return images[randomNumber(0, images.length - 1)];
};

export const getInitials = (name) => {
    if (!name) {
        return '';
    }
    const splitName = name.trim().split(' ');
    if (splitName.length === 1) {
        return splitName[0][0];
    }
    return splitName[0][0] + splitName[splitName.length - 1][0];
};

export const encodeBase64 = (str) => {
    return btoa(str);
};

export const decodeBase64 = (str) => {
    return atob(str);
};
