import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ 
  userData, 
  tasks, 
  rewards, 
  onUpdateUserData, 
  onAddTask, 
  onAddReward 
}) {
  const [addTaskModalVisible, setAddTaskModalVisible] = useState(false);
  const [addRewardModalVisible, setAddRewardModalVisible] = useState(false);
  const [ratioModalVisible, setRatioModalVisible] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newRewardName, setNewRewardName] = useState('');
  const [newRatio, setNewRatio] = useState(userData.taskRewardRatio?.toString() || '1');

  const calculateDailyAverage = () => {
    const days = 7;
    return {
      tasks: Math.round((userData.totalTaskTime || 0) / days),
      rewards: Math.round((userData.totalRewardTime || 0) / days)
    };
  };

  const handleUpdateRatio = () => {
    const ratio = parseFloat(newRatio);
    if (ratio > 0) {
      onUpdateUserData({ taskRewardRatio: ratio });
      setRatioModalVisible(false);
      Alert.alert('Ratio actualizado', `Nueva relación: 1 min tarea = ${ratio} min recompensa`);
    } else {
      Alert.alert('Error', 'El ratio debe ser mayor a 0');
    }
  };

  const handleAddTask = () => {
    if (newTaskName.trim()) {
      onAddTask(newTaskName.trim());
      setNewTaskName('');
      setAddTaskModalVisible(false);
      Alert.alert('¡Tarea añadida!', `"${newTaskName}" ha sido añadida a tus tareas`);
    } else {
      Alert.alert('Error', 'Por favor ingresa un nombre para la tarea');
    }
  };

  const handleAddReward = () => {
    if (newRewardName.trim()) {
      onAddReward(newRewardName.trim());
      setNewRewardName('');
      setAddRewardModalVisible(false);
      Alert.alert('¡Recompensa añadida!', `"${newRewardName}" ha sido añadida a tus recompensas`);
    } else {
      Alert.alert('Error', 'Por favor ingresa un nombre para la recompensa');
    }
  };

  const dailyAverage = calculateDailyAverage();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>

      {/* Estadísticas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{userData.totalTaskTime || 0}</Text>
            <Text style={styles.statLabel}>Minutos en Tareas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{userData.totalRewardTime || 0}</Text>
            <Text style={styles.statLabel}>Minutos en Recompensas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyAverage.tasks}</Text>
            <Text style={styles.statLabel}>Promedio Diario Tareas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyAverage.rewards}</Text>
            <Text style={styles.statLabel}>Promedio Diario Recompensas</Text>
          </View>
        </View>
      </View>

      {/* Configuración */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configuración</Text>
        
        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setAddTaskModalVisible(true)}
        >
          <Ionicons name="add-circle" size={24} color="#007AFF" />
          <Text style={styles.configButtonText}>Añadir Nueva Tarea</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setAddRewardModalVisible(true)}
        >
          <Ionicons name="add-circle" size={24} color="#34C759" />
          <Text style={styles.configButtonText}>Añadir Nueva Recompensa</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.configButton}
          onPress={() => setRatioModalVisible(true)}
        >
          <Ionicons name="settings" size={24} color="#FF9500" />
          <Text style={styles.configButtonText}>
            Ratio Tarea/Recompensa: 1:{userData.taskRewardRatio || 1}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de Tareas y Recompensas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Tareas ({tasks.length})</Text>
        {tasks.map(task => (
          <View key={task.id} style={styles.listItem}>
            <Text style={styles.itemName}>{task.name}</Text>
            <Text style={styles.durationText}>{task.duration} min</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis Recompensas ({rewards.length})</Text>
        {rewards.map(reward => (
          <View key={reward.id} style={styles.listItem}>
            <Text style={styles.itemName}>{reward.name}</Text>
            <Text style={styles.durationText}>{reward.duration} min</Text>
          </View>
        ))}
      </View>

      {/* Modal para añadir tarea */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addTaskModalVisible}
        onRequestClose={() => setAddTaskModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Añadir Nueva Tarea</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la tarea"
              value={newTaskName}
              onChangeText={setNewTaskName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setAddTaskModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleAddTask}
              >
                <Text style={styles.confirmButtonText}>Añadir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal para añadir recompensa */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addRewardModalVisible}
        onRequestClose={() => setAddRewardModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Añadir Nueva Recompensa</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la recompensa"
              value={newRewardName}
              onChangeText={setNewRewardName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setAddRewardModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleAddReward}
              >
                <Text style={styles.confirmButtonText}>Añadir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal para ratio */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={ratioModalVisible}
        onRequestClose={() => setRatioModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Configurar Ratio</Text>
            <Text style={styles.ratioDescription}>
              Establece cuántos minutos de recompensa obtienes por cada minuto de tarea
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: 1.0"
              keyboardType="numeric"
              value={newRatio}
              onChangeText={setNewRatio}
            />
            <View style={styles.modalButtons}>
             