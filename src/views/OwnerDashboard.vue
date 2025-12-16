<template>
  <div class="dashboard-container">
    <h2>Вітаємо!</h2>
    <p>Це основна панель керування, де зібрана вся важлива інформація.</p>

    <div class="stats-grid">
      <div class="stat-card">
        <h3>Наші Улюбленці</h3>
        <p class="stat-value">{{ petsCount }}</p>
        <router-link to="/pets">Переглянути</router-link>
      </div>
      <div class="stat-card">
        <h3>Заплановані Візити</h3>
        <p class="stat-value">{{ scheduledAppointmentsCount }}</p>
        <router-link to="/appointments">Перейти</router-link>
      </div>
      <div class="stat-card">
        <h3>Останній Запис</h3>
        <p class="stat-value">{{ lastRecordDate }}</p>
        <router-link to="/medical-records">Переглянути</router-link>
      </div>
    </div>
    <div class="dashboard-container">
      <router-link to="/pets" class="btn-primary">Додати улюбленця</router-link>
    </div>
    <div class="dashboard-container">
      <router-link to="/appointments/new" class="btn-primary">Запланувати новий візит</router-link>
    </div>
  </div>
</template>

<script>
import { petService } from '@/api/petService';
import { appointmentService } from '@/api/appointmentService';
import { medicalRecordService } from '@/api/medicalRecordService';

export default {
  name: 'OwnerDashboard',
  data() {
    return {
      petsCount: 0,
      scheduledAppointmentsCount: 0,
      lastRecordDate: 'N/A'
    };
  },
  async created() {
    await this.loadStats();
  },
  methods: {
    async loadStats() {
      try {
        // Load pets count
        const pets = await petService.fetchAllPets();
        this.petsCount = pets.length;

        // Load scheduled appointments count
        const appointments = await appointmentService.fetchAllAppointments();
        this.scheduledAppointmentsCount = appointments.filter(
          app => app.status === 'Scheduled'
        ).length;

        // Load last medical record date
        const records = await medicalRecordService.fetchAllRecords();
        if (records.length > 0) {
          const sortedRecords = records.sort(
            (a, b) => new Date(b.recordDate) - new Date(a.recordDate)
          );
          const lastDate = new Date(sortedRecords[0].recordDate);
          this.lastRecordDate = lastDate.toLocaleDateString('uk-UA');
        }
      } catch (error) {
        console.error('Error loading dashboard stats:', error);
      }
    }
  }
};
</script>

<style scoped>
.dashboard-container {
  max-width: 1250px;
  margin: 0 auto;
}

.dashboard-container h2 {
  color: #5d4037;
  font-size: 2.3em;
  margin-bottom: 8px;
  text-align: center;
  font-weight: 600;
}

.dashboard-container > p {
  text-align: center;
  color: #8d6e63;
  font-size: 1.05em;
  margin-bottom: 35px;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 20px;
  margin: 28px 0;
}

.stat-card {
  background: #fff;
  padding: 22px;
  border-radius: 10px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  border: 2px solid #ffe0b2;
}

.stat-card:hover {
  box-shadow: 0 7px 20px rgba(217, 118, 56, 0.2);
}

.stat-card h3 {
  color: #d97638;
  font-size: 1.2em;
  margin-bottom: 14px;
  font-weight: 600;
}

.stat-value {
  font-size: 2.8em;
  font-weight: 700;
  color: #ff6f00;
  margin: 14px 0;
}

.stat-card a {
  display: inline-block;
  color: #fff;
  background: #d97638;
  text-decoration: none;
  font-weight: 500;
  padding: 9px 18px;
  border-radius: 5px;
}

.stat-card a:hover {
  background: #c2621f;
}

.btn-primary {
  display: inline-block;
  background: #ff9800;
  color: #fff;
  padding: 15px 30px;
  text-decoration: none;
  border-radius: 8px;
  margin-top: 26px;
  font-weight: 600;
  font-size: 1.05em;
  box-shadow: 0 5px 16px rgba(255, 152, 0, 0.35);
  text-align: center;
  border: none;
}

.btn-primary:hover {
  background: #f57c00;
  box-shadow: 0 7px 20px rgba(245, 124, 0, 0.45);
}
</style>