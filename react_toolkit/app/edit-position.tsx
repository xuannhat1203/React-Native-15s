import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { updatePosition, clearError } from '../redux/slices/positionSlice';
import { router } from 'expo-router';

const EditPositionScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedPosition, loading } = useSelector((state: RootState) => state.positions);

  const [formData, setFormData] = useState({
    name: '',
    latitude: '',
    longitude: '',
    address: '',
    description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (selectedPosition) {
      setFormData({
        name: selectedPosition.name,
        latitude: selectedPosition.latitude.toString(),
        longitude: selectedPosition.longitude.toString(),
        address: selectedPosition.address || '',
        description: selectedPosition.description || '',
      });
    } else {
      // Nếu không có vị trí được chọn, quay lại trang trước
      router.back();
    }
  }, [selectedPosition]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Tên vị trí là bắt buộc';
    }

    if (!formData.latitude.trim()) {
      newErrors.latitude = 'Vĩ độ là bắt buộc';
    } else if (isNaN(Number(formData.latitude))) {
      newErrors.latitude = 'Vĩ độ phải là số';
    } else if (Number(formData.latitude) < -90 || Number(formData.latitude) > 90) {
      newErrors.latitude = 'Vĩ độ phải từ -90 đến 90';
    }

    if (!formData.longitude.trim()) {
      newErrors.longitude = 'Kinh độ là bắt buộc';
    } else if (isNaN(Number(formData.longitude))) {
      newErrors.longitude = 'Kinh độ phải là số';
    } else if (Number(formData.longitude) < -180 || Number(formData.longitude) > 180) {
      newErrors.longitude = 'Kinh độ phải từ -180 đến 180';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!selectedPosition || !validateForm()) {
      return;
    }

    try {
      await dispatch(updatePosition({
        ...selectedPosition,
        name: formData.name.trim(),
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude),
        address: formData.address.trim(),
        description: formData.description.trim(),
      })).unwrap();

      Alert.alert('Thành công', 'Vị trí đã được cập nhật thành công!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể cập nhật vị trí. Vui lòng thử lại.');
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Hủy chỉnh sửa',
      'Bạn có chắc muốn hủy? Các thay đổi chưa lưu sẽ bị mất.',
      [
        { text: 'Tiếp tục chỉnh sửa', style: 'cancel' },
        { text: 'Hủy', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  if (!selectedPosition) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorMessage}>Không tìm thấy vị trí để chỉnh sửa</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Hủy</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Chỉnh sửa vị trí</Text>
        <TouchableOpacity onPress={handleSubmit} style={styles.saveButton} disabled={loading}>
          <Text style={styles.saveButtonText}>Lưu</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tên vị trí *</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Nhập tên vị trí"
            maxLength={100}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Vĩ độ *</Text>
            <TextInput
              style={[styles.input, errors.latitude && styles.inputError]}
              value={formData.latitude}
              onChangeText={(text) => setFormData({ ...formData, latitude: text })}
              placeholder="21.0285"
              keyboardType="numeric"
              maxLength={10}
            />
            {errors.latitude && <Text style={styles.errorText}>{errors.latitude}</Text>}
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Kinh độ *</Text>
            <TextInput
              style={[styles.input, errors.longitude && styles.inputError]}
              value={formData.longitude}
              onChangeText={(text) => setFormData({ ...formData, longitude: text })}
              placeholder="105.8542"
              keyboardType="numeric"
              maxLength={10}
            />
            {errors.longitude && <Text style={styles.errorText}>{errors.longitude}</Text>}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Địa chỉ</Text>
          <TextInput
            style={styles.input}
            value={formData.address}
            onChangeText={(text) => setFormData({ ...formData, address: text })}
            placeholder="Nhập địa chỉ chi tiết"
            maxLength={200}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mô tả</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            placeholder="Nhập mô tả về vị trí"
            multiline
            numberOfLines={4}
            maxLength={500}
          />
        </View>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Đang cập nhật vị trí...</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cancelButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  cancelButtonText: {
    color: '#FF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#FF4444',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#FF4444',
    fontSize: 14,
    marginTop: 4,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorMessage: {
    fontSize: 16,
    color: '#FF4444',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default EditPositionScreen;
