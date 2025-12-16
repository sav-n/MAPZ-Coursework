import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';
const STORAGE_KEY = 'zoomedcenter_medical_records';

// Default medical records for initial load
const defaultRecords = [
    {
        recordId: 201,
        petId: 1,
        appointmentId: 101,
        recordDate: '2025-12-10T10:00:00Z',
        diagnosis: 'Алергічна реакція на корм',
        treatmentPlan: 'Антигістамінні препарати, перехід на гіпоалергенний корм.',
        notes: 'Виявлено почервоніння шкіри та сверблячка. Рекомендовано змінити раціон.',
        petNameDisplay: 'Шарік (Лабрадор)',
        veterinarian: 'Іваненко О.П.'
    },
    {
        recordId: 202,
        petId: 2,
        appointmentId: 102,
        recordDate: '2025-12-15T14:30:00Z',
        diagnosis: 'Профілактичний огляд',
        treatmentPlan: 'Планова вакцинація від сказу та чумки.',
        notes: 'Загальний стан задовільний. Вага в нормі. Вакцинація проведена успішно.',
        petNameDisplay: 'Барсик (Британська)',
        veterinarian: 'Коваль М.І.'
    },
    {
        recordId: 203,
        petId: 3,
        appointmentId: 103,
        recordDate: '2025-11-28T09:00:00Z',
        diagnosis: 'Стерилізація',
        treatmentPlan: 'Післяопераційний догляд, обробка шва, антибіотики 5 днів.',
        notes: 'Операція пройшла без ускладнень. Наступний контрольний огляд через тиждень.',
        petNameDisplay: 'Люсі (Хаскі)',
        veterinarian: 'Петренко С.В.'
    },
    {
        recordId: 204,
        petId: 4,
        appointmentId: 104,
        recordDate: '2025-12-05T11:15:00Z',
        diagnosis: 'Отит зовнішнього вуха',
        treatmentPlan: 'Краплі в вуха 2 рази на день, протизапальні препарати.',
        notes: 'Виявлено запалення та виділення з вуха. Власнику надано інструкції по догляду.',
        petNameDisplay: 'Снежок (Перська)',
        veterinarian: 'Іваненко О.П.'
    }
];

// Load from localStorage or use defaults
const loadRecordsFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : defaultRecords;
    } catch (error) {
        console.error('Error loading medical records from localStorage:', error);
        return defaultRecords;
    }
};

// Save to localStorage
const saveRecordsToStorage = (records) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
        console.error('Error saving medical records to localStorage:', error);
    }
};

let simulatedRecords = loadRecordsFromStorage();

export const medicalRecordService = {

    /**
     * Отримує список усіх медичних записів (для персоналу)
     */
    async fetchAllRecords() {
        try {
            simulatedRecords = loadRecordsFromStorage();
            return Promise.resolve(simulatedRecords);
        } catch (error) {
            console.error('Помилка при завантаженні медичних записів:', error);
            return [];
        }
    },

    /**
     * Отримує записи для конкретного вихованця (для власника)
     */
    async fetchRecordsByPetId(petId) {
        simulatedRecords = loadRecordsFromStorage();
        const records = simulatedRecords.filter(r => r.petId === petId);
        return Promise.resolve(records);
    }
};