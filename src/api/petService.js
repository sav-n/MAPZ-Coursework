// src/api/petService.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';
const STORAGE_KEY = 'zoomedcenter_pets';

// Default pets for initial load
const defaultPets = [
    { petId: 1, name: 'Шарік', species: 'Собака', breed: 'Лабрадор', dateOfBirth: '2019-03-12', owner: 'Петренко Олег' },
    { petId: 2, name: 'Барсик', species: 'Кіт', breed: 'Британська', dateOfBirth: '2021-07-08', owner: 'Коваленко Марія' },
    { petId: 3, name: 'Люсі', species: 'Собака', breed: 'Хаскі', dateOfBirth: '2022-11-25', owner: 'Шевченко Ірина' },
    { petId: 4, name: 'Снежок', species: 'Кіт', breed: 'Перська', dateOfBirth: '2020-02-14', owner: 'Бондаренко Андрій' },
];

// Load from localStorage or use defaults
const loadPetsFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : defaultPets;
    } catch (error) {
        console.error('Error loading pets from localStorage:', error);
        return defaultPets;
    }
};

// Save to localStorage
const savePetsToStorage = (pets) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
    } catch (error) {
        console.error('Error saving pets to localStorage:', error);
    }
};

let simulatedPets = loadPetsFromStorage();

export const petService = {

    async fetchAllPets() {
        simulatedPets = loadPetsFromStorage();
        return Promise.resolve(simulatedPets);
    },

    async getPetDetails(petId) {
        const pet = simulatedPets.find(p => p.petId === petId);
        if (pet) {
            return Promise.resolve(pet);
        }
        throw new Error(`Вихованець з ID ${petId} не знайдений.`);
    },

    async addPet(petData) {
        const newId = Date.now();
        const newPet = { ...petData, petId: newId };
        simulatedPets.push(newPet);
        savePetsToStorage(simulatedPets);
        return Promise.resolve(newPet);
    },

    async updatePet(petId, petData) {
        const index = simulatedPets.findIndex(p => p.petId === petId);
        if (index !== -1) {
            simulatedPets[index] = { ...simulatedPets[index], ...petData };
            savePetsToStorage(simulatedPets);
            return Promise.resolve(simulatedPets[index]);
        }
        throw new Error(`Вихованець з ID ${petId} не знайдений.`);
    },

    /**
     * Видаляє вихованця (НОВА ФУНКЦІЯ)
     */
    async deletePet(petId) {
        try {
            const initialLength = simulatedPets.length;
            simulatedPets = simulatedPets.filter(p => p.petId !== petId);

            if (simulatedPets.length === initialLength) {
                throw new Error(`Вихованець з ID ${petId} не знайдений для видалення.`);
            }
            savePetsToStorage(simulatedPets);
            return Promise.resolve();
        } catch (error) {
            console.error(`Помилка при видаленні вихованця ${petId}:`, error);
            throw new Error('Не вдалося видалити вихованця.');
        }
    }
};