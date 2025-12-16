// src/api/appointmentService.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';
const STORAGE_KEY = 'zoomedcenter_appointments';

// Default appointments for initial load
const defaultAppointments = [
    { appointmentId: 101, petId: 1, date: "2025-12-16T10:00:00.000Z", status: 'Scheduled', petName: 'Шарік (Лабрадор)', service: 'Планова вакцинація' },
    { appointmentId: 102, petId: 2, date: "2025-12-17T14:30:00.000Z", status: 'Scheduled', petName: 'Барсик (Британська)', service: 'Профілактичний огляд' },
    { appointmentId: 103, petId: 3, date: "2025-12-15T09:00:00.000Z", status: 'Completed', petName: 'Люсі (Хаскі)', service: 'Стерилізація' },
];

// Load from localStorage or use defaults
const loadAppointmentsFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : defaultAppointments;
    } catch (error) {
        console.error('Error loading appointments from localStorage:', error);
        return defaultAppointments;
    }
};

// Save to localStorage
const saveAppointmentsToStorage = (appointments) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch (error) {
        console.error('Error saving appointments to localStorage:', error);
    }
};

let simulatedAppointments = loadAppointmentsFromStorage();

export const appointmentService = {

    async fetchAllAppointments() {
        simulatedAppointments = loadAppointmentsFromStorage();
        return Promise.resolve(simulatedAppointments);
    },

    async placeAppointment(appointmentData) {
        const newId = Date.now();
        const newAppointment = {
            ...appointmentData,
            appointmentId: newId,
            status: appointmentData.status || 'Scheduled',
            petName: `Вихованець ID ${appointmentData.petId}`
        };
        simulatedAppointments.push(newAppointment);
        saveAppointmentsToStorage(simulatedAppointments);
        return Promise.resolve(newAppointment);
    },

    async cancelAppointment(appointmentId) {
        const index = simulatedAppointments.findIndex(app => app.appointmentId === appointmentId);
        if (index !== -1) {
            simulatedAppointments[index].status = 'Cancelled';
            saveAppointmentsToStorage(simulatedAppointments);
        }
        return Promise.resolve();
    }
};