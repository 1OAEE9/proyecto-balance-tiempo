import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  ScrollView,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RewardsScreen({ rewards, onRecordActivity, onAddReward }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [randomRewardModalVisible, setRandomRewardModalVisible] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [duration, setDuration] = useState('');

  const handleRecordActivity = (rewardId, minutes) => {
    if (!minutes || isNaN(minutes) || parseInt(minutes) <= 0) {
      Alert.alert('Error', 'Por favor ingresa una duración válida');
      return;
    }
    onRecordActivity('reward', rewardId, parseInt(minutes));
    setModalVisible(false);
    setRandomRewardModalVisible(false);
    setDuration('');
    Alert.alert('¡Disfruta!', `Recompensa registrada por ${minutes} minutos`);
  };

  const getRandomReward = () => {
    if (rewards.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * rewards.length);
    return rewards[randomIndex];
  };

  const randomReward = getRandomReward();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Mis Recompensas</Text>
        
        {rewards.map(reward => (
          <View key={reward.id} style={styles.rewardItem}>
            <Text style={styles.rewardName}>{reward.name}</Text>
            <Text style={styles.rewardDuration}>
              Tiempo total: {reward.duration} min
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="time" size={24} color="white" />
          <Text style={styles.buttonText}>Registrar Recompensa</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => setRandomRewardModalVisible(true)}
        >
          <Ionicons name="shuffle" size={24} color="white" />
          <Text style={styles.buttonText}>Recompensa Aleatoria</Text>
        </TouchableOpacity>
      </View>

      {/* Modal para registrar recompensa */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Registrar Recompensa</Text>
            <ScrollView>
              {rewards.map(reward => (
                <TouchableOpacity
                  key={reward.id}
                  style={[
                    styles.modalItem,
                    selectedReward?.id === reward.id && styles.selectedItem
                  ]}
                  onPress={() => setSelectedReward(reward)}
                >
                  <Text>{reward.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {selectedReward && (
              <View style={styles.durationContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Duración en minutos"
                  keyboardType="numeric"
                  value={duration}
                  onChangeText={setDuration}
                />
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={() => handleRecordActivity(selectedReward.id, duration)}
                >
                  <Text style={styles.confirmButtonText}>Registrar</Text>
                </TouchableOpacity>
              </View>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal para recompensa aleatoria */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={randomRewardModalVisible}
        onRequestClose={() => setRandomRewardModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Recompensa Aleatoria</Text>
            {randomReward ? (
              <View style={styles.randomRewardContainer}>
                <Text style={styles.randomRewardText}>
                  ¡Tu recompensa aleatoria es:{"\n"}{randomReward.name}!
                </Text>
                <View style={styles.durationContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Duración en minutos"
                    keyboardType="numeric"
                    value={duration}
                    onChangeText={setDuration}
                  />
                  <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={() => handleRecordActivity(randomReward.id, duration)}
                  >
                    <Text style={styles.confirmButtonText}>Disfrutar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <Text>No hay recompensas disponibles</Text>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setRandomRewardModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  rewardItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  rewardDuration: {
    fontSize: 14,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  button: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.45,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedItem: {
    backgroundColor: '#e8f5e8',
  },
  durationContainer: {
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  confirmButton: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 15,
    padding: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#34C759',
  },
  randomRewardContainer: {
    alignItems: 'center',
  },
  randomRewardText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15,
  },
});