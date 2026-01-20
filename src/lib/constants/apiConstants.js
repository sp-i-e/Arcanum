export const API_BASE_URL = 'http://localhost:8080';
export const GET_TITLES_API = '/api/v1/titles';
export const GET_BLOGS_API = '/api/v1/blogs';
export const GET_NAV_API = (title) => `/api/v1/titles/${title}/navs`;
export const GET_CONTENT_API = (title) => `/api/v1/titles/${title}/content`;
