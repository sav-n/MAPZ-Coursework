<template>
  <div class="appointment-form-container">
    <h2>Планування Нового Візиту</h2>
    <form @submit.prevent="submitAppointment">

      <label for="petId">Улюбленець:</label>
      <select id="petId" v-model="form.petId" required @change="updatePetDisplay">
        <option disabled value="">Оберіть улюбленця</option>
        <option v-for="pet in pets" :key="pet.petId" :value="pet.petId">
          {{ pet.name }} ({{ pet.species }})
        </option>
      </select>

      <label for="date">Дата та Час:</label>
      <input type="datetime-local" id="date" v-model="form.date" required>

      <label for="service">Послуга:</label>
      <select id="service" v-model="form.clinicServiceId" required>
        <option disabled value="">Оберіть послугу</option>
        <option value="1">Плановий огляд</option>
        <option value="2">Хірургічне втручання</option>
      </select>

      <button type="submit" :disabled="loading" class="btn-submit">
        {{ loading ? 'Планування...' : 'Запланувати Візит' }}
      </button>
    </form>
  </div>
</template>

<script>
import { appointmentService } from '@/api/appointmentService';
import { petService } from '@/api/petService';

export default {
  name: 'AppointmentForm',
  data() {
    return {
      form: {
        petId: '',
        date: '',
        clinicServiceId: '',
        status: 'Scheduled',
        petNameDisplay: '' // НОВЕ ПОЛЕ для передачі коректного імені в запис
      },
      pets: [],
      loading: false
    };
  },
  async created() {
    this.pets = await petService.fetchAllPets();
  },
  methods: {
    // Формування імені та виду тварини
    updatePetDisplay(event) {
      const selectedPetId = parseInt(event.target.value);
      const selectedPet = this.pets.find(p => p.petId === selectedPetId);
      if (selectedPet) {
        this.form.petNameDisplay = `${selectedPet.name} (${selectedPet.species})`;
      } else {
        this.form.petNameDisplay = '';
      }
    },

    async submitAppointment() {
      this.loading = true;
      try {
        // Передаємо petNameDisplay як petName для коректного відображення в Appointments.vue
        await appointmentService.placeAppointment({
          ...this.form,
          petName: this.form.petNameDisplay
        });

        alert('Візит успішно заплановано!');
        this.form = { petId: '', date: '', clinicServiceId: '', status: 'Scheduled', petNameDisplay: '' };
        this.$router.push('/appointments');
      } catch (e) {
        alert(e.message);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
<style scoped>
.appointment-form-container {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
form label {
  display: block;
  margin-top: 15px;
  font-weight: bold;
}
form input, form select {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}
.btn-submit {
  display: block;
  width: 100%;
  padding: 12px;
  margin-top: 20px;
  background-color: #ff9800;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1em;
  cursor: pointer;
}

.btn-submit:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>