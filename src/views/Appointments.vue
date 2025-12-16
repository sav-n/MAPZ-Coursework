<template>
  <div class="appointments-container container">
    <h1>Візити до Лікаря</h1>

    <div class="header-actions">
      <router-link to="/appointments/new" class="btn-primary">
        + Запланувати новий візит
      </router-link>
    </div>

    <p v-if="loading">Завантаження візитів...</p>
    <p v-else-if="appointments.length === 0">Наразі немає запланованих візитів.</p>

    <div v-else class="appointment-grid">
      <div
          v-for="appointment in appointments"
          :key="appointment.appointmentId"
          :class="['appointment-card', { 'cancelled-card': appointment.status === 'Cancelled' }]"
      >
        <h3>Візит #{{ appointment.appointmentId }}</h3>

        <p>
          <strong>Дата та час:</strong>
          {{ formatDate(appointment.date) }}
        </p>

        <p>
          <strong>Улюбленець:</strong>
          {{ appointment.petName || 'Невідомий' }}
        </p>

        <p>
          <strong>Статус:</strong>
          <span :class="['status', getStatusClass(appointment.status)]">
            {{ translateStatus(appointment.status) }}
          </span>
        </p>

        <button
            @click="handleCancel(appointment.appointmentId)"
            :disabled="appointment.status === 'Cancelled'"
            :class="['btn-action', { 'btn-cancelled': appointment.status === 'Cancelled', 'btn-active-cancel': appointment.status !== 'Cancelled' }]"
        >
          Скасувати Візит
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { appointmentService } from '@/api/appointmentService';

export default {
  name: 'AppointmentsView',
  data() {
    return {
      appointments: [],
      loading: false
    };
  },
  async created() {
    await this.loadAppointments();
  },
  methods: {
    async loadAppointments() {
      this.loading = true;
      try {
        this.appointments = await appointmentService.fetchAllAppointments();
      } catch (e) {
        alert("Помилка завантаження візитів: " + e.message);
      } finally {
        this.loading = false;
      }
    },

    // Перекладає статус з англійської на українську
    translateStatus(status) {
      switch (status) {
        case 'Scheduled':
          return 'Заплановано';
        case 'Completed':
          return 'Виконано';
        case 'Cancelled':
          return 'Скасовано';
        default:
          return status;
      }
    },

    // Додає клас для фарбування тексту статусу (як на зображенні)
    getStatusClass(status) {
      if (status === 'Cancelled') return 'status-cancelled';
      if (status === 'Scheduled') return 'status-scheduled';
      return 'status-default';
    },

    // Форматує дату для кращого відображення
    formatDate(dateString) {
      if (!dateString) return 'N/A';
      const options = { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleTimeString('uk-UA', options);
    },

    // Логіка скасування візиту
    async handleCancel(id) {
      if (!confirm(`Ви впевнені, що хочете скасувати візит #${id}?`)) {
        return;
      }
      try {
        await appointmentService.cancelAppointment(id);

        // Знаходимо візит у локальному масиві та оновлюємо його статус
        const index = this.appointments.findIndex(app => app.appointmentId === id);
        if (index !== -1) {
          this.appointments[index].status = 'Cancelled';
        }

        // Якщо потрібно ВИДАЛЯТИ з масиву (а не робити сірим):
        // this.appointments = this.appointments.filter(app => app.appointmentId !== id);

        alert(`Візит #${id} успішно скасовано.`);
      } catch (e) {
        alert(`Помилка скасування: ${e.message}`);
      }
    }
  }
};
</script>

<style scoped>
.appointments-container {
  max-width: 1300px;
  margin: 0 auto;
}

.appointments-container h1 {
  color: #5d4037;
  font-size: 2.1em;
  margin-bottom: 22px;
  text-align: center;
  font-weight: 600;
}

.header-actions {
  margin-bottom: 28px;
  text-align: right;
}

.btn-primary {
  display: inline-block;
  padding: 13px 26px;
  background: #ff9800;
  color: #fff;
  text-decoration: none;
  border-radius: 7px;
  font-weight: 600;
  font-size: 1.02em;
  box-shadow: 0 4px 14px rgba(255, 152, 0, 0.3);
}

.btn-primary:hover {
  background: #f57c00;
}

.appointment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 20px;
  margin-top: 22px;
}

.appointment-card {
  border: 2px solid #ffe0b2;
  padding: 22px;
  border-radius: 10px;
  background-color: #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}

.appointment-card:hover {
  box-shadow: 0 7px 20px rgba(217, 118, 56, 0.2);
}

.cancelled-card {
  background-color: #f5f5f5;
  border-color: #e0e0e0;
  opacity: 0.75;
}

.appointment-card h3 {
  color: #d97638;
  font-size: 1.25em;
  margin-bottom: 14px;
  border-bottom: 2px solid #ffccbc;
  padding-bottom: 10px;
  font-weight: 600;
}

.appointment-card p {
  margin: 11px 0;
  color: #424242;
  font-size: 0.98em;
}

.appointment-card strong {
  color: #5d4037;
  font-weight: 600;
}

.status {
  display: inline-block;
  padding: 5px 13px;
  border-radius: 15px;
  font-weight: 600;
  font-size: 0.88em;
}

.status-scheduled {
  background-color: #e1f5fe;
  color: #0277bd;
}

.status-cancelled {
  background-color: #ffebee;
  color: #c62828;
}

.status-default {
  background-color: #f5f5f5;
  color: #616161;
}

.btn-action {
  display: block;
  width: 100%;
  padding: 11px;
  margin-top: 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.98em;
}

.btn-active-cancel {
  background-color: #e53935;
  color: #fff;
}

.btn-active-cancel:hover {
  background-color: #c62828;
}

.btn-cancelled {
  background-color: #bdbdbd;
  color: #fff;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>