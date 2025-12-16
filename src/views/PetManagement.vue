<template>
  <div class="pet-management-container container">
    <h1>Наші Улюбленці</h1>

    <div class="pet-form-section">
      <h3>{{ isEditing ? 'Редагувати Улюбленця' : 'Додати Нового Улюбленця' }}</h3>
      <form @submit.prevent="savePet">
        <input type="text" v-model="currentPet.name" placeholder="Ім'я" required>
        <input type="text" v-model="currentPet.species" placeholder="Вид (Собака, Кіт, тощо)" required>
        <input type="date" v-model="currentPet.dateOfBirth" placeholder="Дата народження" required>

        <button type="submit" class="btn-primary">{{ isEditing ? 'Зберегти Зміни' : 'Додати Улюбленця' }}</button>
        <button type="button" @click="resetForm" v-if="isEditing" class="btn-cancel">Скасувати</button>
      </form>
    </div>

    <hr>

    <h2>Список Улюбленців</h2>
    <div class="pet-grid">
      <div v-for="pet in pets" :key="pet.petId" class="pet-card">
        <PetDetailsCard :pet="pet" @view-details="editPet(pet)"/>

        <div class="pet-actions">
          <button @click="editPet(pet)" class="btn-edit">Редагувати</button>
          <button @click="deletePet(pet.petId, pet.name)" class="btn-delete">Видалити</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { petService } from '@/api/petService';
import PetDetailsCard from '@/components/PetDetailsCard.vue';

export default {
  name: 'PetManagementView',
  components: {
    PetDetailsCard
  },
  data() {
    return {
      pets: [],
      currentPet: {
        name: '',
        species: '',
        dateOfBirth: ''
      },
      isEditing: false
    };
  },
  async created() {
    await this.loadPets();
  },
  methods: {
    async loadPets() {
      this.pets = await petService.fetchAllPets();
    },

    editPet(pet) {
      this.currentPet = { ...pet };
      this.isEditing = true;
    },

    resetForm() {
      this.currentPet = { name: '', species: '', dateOfBirth: '' };
      this.isEditing = false;
    },

    async savePet() {
      try {
        if (this.isEditing) {
          const updatedPet = await petService.updatePet(this.currentPet.petId, this.currentPet);
          const index = this.pets.findIndex(p => p.petId === updatedPet.petId);
          if (index !== -1) this.pets[index] = updatedPet;
          alert(`Інформацію про ${updatedPet.name} оновлено!`);
        } else {
          const newId = Date.now();
          const newPet = { ...this.currentPet, petId: newId };
          await petService.addPet(newPet);
          this.pets.push(newPet);
          alert(`Улюбленця ${newPet.name} додано!`);
        }

        this.resetForm();
        await this.loadPets();
      } catch (e) {
        alert(e.message);
      }
    },

    /**
     * Видалення улюбленця
     */
    async deletePet(id, name) {
      if (!confirm(`Ви впевнені, що хочете видалити улюбленця ${name}? Це не можна скасувати!`)) {
        return;
      }
      try {
        await petService.deletePet(id);

        // Видалення улюбленця з локального масиву
        this.pets = this.pets.filter(p => p.petId !== id);
        alert(`Улюбленця ${name} успішно видалено.`);
      } catch (e) {
        alert(e.message);
      }
    }
  }
};
</script>

<style scoped>
.pet-management-container {
  max-width: 1250px;
  margin: 0 auto;
}

.pet-management-container h1 {
  color: #5d4037;
  font-size: 2.1em;
  margin-bottom: 26px;
  text-align: center;
  font-weight: 600;
}

.pet-form-section {
  background: #fff;
  padding: 24px;
  border-radius: 10px;
  margin-bottom: 28px;
  box-shadow: 0 4px 14px rgba(93, 64, 55, 0.15);
  border-top: 4px solid #d97638;
}

.pet-form-section h3 {
  color: #d97638;
  font-size: 1.4em;
  margin-bottom: 18px;
  font-weight: 600;
}

.pet-form-section form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
  align-items: end;
}

.pet-form-section input {
  padding: 11px 15px;
  border: 2px solid #ffccbc;
  border-radius: 6px;
  font-size: 0.98em;
}

.pet-form-section input:focus {
  outline: none;
  border-color: #ff9800;
}

.btn-primary {
  background: #ff9800;
  color: #fff;
  padding: 11px 22px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 0 3px 10px rgba(255, 152, 0, 0.3);
}

.btn-primary:hover {
  background: #f57c00;
}

.btn-cancel {
  background-color: #8d6e63;
  color: #fff;
  padding: 11px 22px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.btn-cancel:hover {
  background-color: #6d4c41;
}

.pet-management-container h2 {
  color: #5d4037;
  font-size: 1.7em;
  margin: 26px 0 18px 0;
  font-weight: 600;
}

.pet-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 20px;
  margin-top: 22px;
}

.pet-card {
  border: 2px solid #ffe0b2;
  padding: 22px;
  border-radius: 10px;
  background-color: #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}

.pet-card:hover {
  box-shadow: 0 7px 20px rgba(217, 118, 56, 0.2);
}

.pet-actions {
  display: flex;
  gap: 9px;
  margin-top: 18px;
}

.pet-actions button {
  flex: 1;
  padding: 11px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.98em;
}

.btn-edit {
  background-color: #ffa726;
  color: #fff;
}

.btn-edit:hover {
  background-color: #fb8c00;
}

.btn-delete {
  background-color: #e53935;
  color: #fff;
}

.btn-delete:hover {
  background-color: #c62828;
}
</style>