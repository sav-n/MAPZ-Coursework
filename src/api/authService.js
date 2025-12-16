import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

export const authService = {

    /**
     * Симулює вхід користувача в систему
     * @param {string} username
     * @param {string} password
     * @returns {Promise<Object>} - Об'єкт користувача та токен
     */
    async login(username, password) {
        try {
            const url = `${API_BASE_URL}/auth/login`;
            const response = await axios.post(url, { username, password });

            const token = response.data.token;
            localStorage.setItem('user-token', token);

            return response.data.user;
        } catch (error) {
            console.error('Помилка автентифікації:', error);
            throw new Error('Невірний логін або пароль.');
        }
    },

    /**
     * Симулює вихід користувача з системи
     */
    logout() {
        localStorage.removeItem('user-token');
        console.log('Користувач вийшов із системи.');
    },

    /**
     * Перевіряє, чи автентифікований користувач
     * @returns {boolean}
     */
    isAuthenticated() {
        return !!localStorage.getItem('user-token');
    }
};