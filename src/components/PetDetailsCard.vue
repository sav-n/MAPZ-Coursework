<template>
  <div class="pet-details">
    <h3>{{ pet.name }}</h3>
    <p><strong>Вид:</strong> {{ pet.species }}</p>
    <p><strong>Дата народження:</strong> {{ pet.dateOfBirth }}</p>
    <p v-if="pet.ownerName"><strong>Власник:</strong> {{ pet.ownerName }}</p>
  </div>
</template>

<script>
export default {
  name: 'PetDetailsCard',
  props: {
    pet: {
      type: Object,
      required: true,
      default: () => ({
        petId: 0,
        name: 'Невідомий',
        species: 'N/A',
        dateOfBirth: '1900-01-01',
        ownerName: 'Система'
      })
    }
  }
};
</script>

<style scoped>
.pet-details h3 {
  color: #d97638;
  font-size: 1.25em;
  margin-bottom: 14px;
  border-bottom: 2px solid #ffccbc;
  padding-bottom: 10px;
  font-weight: 600;
}

.pet-details p {
  margin: 11px 0;
  color: #424242;
  font-size: 0.98em;
}

.pet-details strong {
  color: #5d4037;
  font-weight: 600;
}
</style>