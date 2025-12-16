<template>
  <div class="records-container container">
    <h2>Медична Історія</h2>

    <div v-if="loading" class="loading-state">Завантаження медичної історії...</div>
    <div v-else-if="records.length === 0" class="empty-state">
      Медична історія відсутня.
    </div>

    <div v-else class="record-grid">
      <div v-for="record in records" :key="record.recordId" class="record-card">
        <h3>Запис #{{ record.recordId }}</h3>
        <p><strong>Улюбленець:</strong> {{ record.petNameDisplay }}</p>
        <p><strong>Дата:</strong> {{ formatDate(record.recordDate) }}</p>

        <div class="details-section">
          <p><strong>Діагноз:</strong> {{ record.diagnosis }}</p>
          <p><strong>План лікування:</strong> {{ record.treatmentPlan }}</p>
          <details class="notes-details">
            <summary>Нотатки</summary>
            <pre>{{ record.notes }}</pre>
          </details>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { medicalRecordService } from '@/api/medicalRecordService';

export default {
  name: 'MedicalRecordsView',
  data() {
    return {
      records: [],
      loading: true
    };
  },
  async created() {
    await this.loadRecords();
  },
  methods: {
    async loadRecords() {
      this.loading = true;
      try {
        this.records = await medicalRecordService.fetchAllRecords();
      } catch (e) {
        alert("Не вдалося завантажити медичну історію.");
      } finally {
        this.loading = false;
      }
    },
    formatDate(dateString) {
      if (!dateString) return 'N/A';
      const options = { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleTimeString('uk-UA', options);
    }
  }
};
</script>

<style scoped>
.records-container {
  max-width: 1300px;
  margin: 0 auto;
}

.records-container h2 {
  color: #5d4037;
  font-size: 2.1em;
  margin-bottom: 10px;
  text-align: center;
  font-weight: 600;
}

.subtitle {
  text-align: center;
  color: #8d6e63;
  font-size: 1.05em;
  margin-bottom: 35px;
  font-style: italic;
}

.record-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 20px;
}

.record-card {
  border: 2px solid #ffe0b2;
  border-radius: 10px;
  padding: 22px;
  background: #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}

.record-card:hover {
  box-shadow: 0 7px 20px rgba(217, 118, 56, 0.2);
}

.record-card h3 {
  color: #d97638;
  font-size: 1.25em;
  border-bottom: 2px solid #ffccbc;
  padding-bottom: 10px;
  margin-bottom: 14px;
  font-weight: 600;
}

.record-card p {
  margin: 9px 0;
  color: #424242;
  line-height: 1.55;
}

.record-card strong {
  color: #5d4037;
  font-weight: 600;
}

.details-section {
  margin-top: 14px;
  border-left: 4px solid #ff9800;
  padding-left: 14px;
  background-color: rgba(255, 224, 178, 0.2);
  border-radius: 0 7px 7px 0;
  padding: 11px 11px 11px 14px;
}

.notes-details {
  margin-top: 14px;
  padding: 11px;
  background-color: #fafafa;
  border-radius: 7px;
  border: 2px solid #ffe0b2;
}

.notes-details summary {
  cursor: pointer;
  font-weight: 600;
  color: #d97638;
  padding: 3px;
}

.notes-details summary:hover {
  color: #f57c00;
}

.notes-details pre {
  white-space: pre-wrap;
  font-size: 0.93em;
  padding: 11px 7px;
  margin: 7px 0 0 0;
  color: #616161;
  line-height: 1.55;
}

.loading-state,
.empty-state {
  text-align: center;
  padding: 55px 18px;
  background: #fff;
  border-radius: 10px;
  margin-top: 35px;
  box-shadow: 0 4px 14px rgba(93, 64, 55, 0.15);
  color: #8d6e63;
  font-size: 1.15em;
}
</style>