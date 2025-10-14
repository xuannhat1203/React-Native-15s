import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ExploreScreen() {
  const features = [
    {
      title: 'Quản lý vị trí',
      description: 'Thêm, sửa, xóa và xem danh sách vị trí',
      icon: 'location.fill' as const,
      color: '#007AFF',
      onPress: () => router.push('/(tabs)'),
    },
    {
      title: 'Bản đồ',
      description: 'Xem vị trí trên bản đồ (sắp có)',
      icon: 'map.fill' as const,
      color: '#34C759',
      onPress: () => alert('Tính năng bản đồ sẽ có trong phiên bản tiếp theo'),
    },
    {
      title: 'Tìm kiếm',
      description: 'Tìm kiếm vị trí theo tên hoặc địa chỉ (sắp có)',
      icon: 'magnifyingglass' as const,
      color: '#FF9500',
      onPress: () => alert('Tính năng tìm kiếm sẽ có trong phiên bản tiếp theo'),
    },
    {
      title: 'Xuất dữ liệu',
      description: 'Xuất danh sách vị trí ra file (sắp có)',
      icon: 'square.and.arrow.up' as const,
      color: '#AF52DE',
      onPress: () => alert('Tính năng xuất dữ liệu sẽ có trong phiên bản tiếp theo'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Khám phá</Text>
        <Text style={styles.subtitle}>Các tính năng của ứng dụng</Text>
      </View>

      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.featureCard, { borderLeftColor: feature.color }]}
            onPress={feature.onPress}
          >
            <View style={styles.featureIcon}>
              <IconSymbol name={feature.icon} size={24} color={feature.color} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
            <IconSymbol name="chevron.right" size={16} color="#999" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Thông tin ứng dụng</Text>
        <Text style={styles.infoText}>
          Ứng dụng quản lý vị trí với các tính năng cơ bản như thêm, sửa, xóa vị trí.
          Được xây dựng với React Native và Expo.
        </Text>
        <Text style={styles.versionText}>Phiên bản 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  featuresContainer: {
    padding: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  infoContainer: {
    margin: 16,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});
