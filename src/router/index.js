
import { createRouter, createWebHistory } from 'vue-router';
import AppointmentsView from '../views/Appointments.vue';
import OwnerDashboard from '../views/OwnerDashboard.vue';
import MedicalRecordsView from '../views/MedicalRecords.vue';
import PetManagementView from '../views/PetManagement.vue';

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: OwnerDashboard
    },
    {
        path: '/appointments',
        name: 'Appointments',
        component: AppointmentsView
    },
    {
        path: '/medical-records',
        name: 'MedicalRecords',
        component: MedicalRecordsView
    },
    {
        path: '/medical-records/:id',
        name: 'RecordDetails',
        component: MedicalRecordsView
    },
    {
        path: '/pets',
        name: 'PetManagement',
        component: PetManagementView
    },
    {
        path: '/appointments/new',
        name: 'NewAppointment',
        component: () => import('../components/AppointmentForm.vue')
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;