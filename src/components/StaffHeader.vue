<template>
  <div class="staff-header">
    <span class="user-info">
      Ласкаво просимо, <strong>{{ staffName }}</strong> ({{ specialization }})
    </span>
    <button @click="logout" class="btn-logout">
      Вийти
    </button>
  </div>
</template>

<script>
import { authService } from '@/api/authService';
import router from '@/router';

export default {
  name: 'StaffHeader',
  props: {
    staffName: { type: String, default: 'Лікар' },
    specialization: { type: String, default: 'Терапевт' }
  },
  methods: {
    logout() {
      authService.logout();
      router.push('/login');
    }
  }
};
</script>

<style scoped>
.staff-header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 10px 20px;
  background-color: #e9ecef;
  border-bottom: 1px solid #dee2e6;
}
.user-info {
  margin-right: 20px;
}
.btn-logout {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}
</style>