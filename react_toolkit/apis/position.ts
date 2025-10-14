import { Position } from '../redux/slices/positionSlice';

// Mock API functions - trong thực tế sẽ gọi API thật
export const positionAPI = {
  // Lấy danh sách vị trí
  getPositions: async (): Promise<Position[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return [
      {
        id: '1',
        name: 'Hồ Gươm',
        latitude: 21.0285,
        longitude: 105.8542,
        address: 'Hoàn Kiếm, Hà Nội',
        description: 'Hồ nước nổi tiếng ở trung tâm Hà Nội',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Chợ Bến Thành',
        latitude: 10.7720,
        longitude: 106.6983,
        address: 'Quận 1, TP.HCM',
        description: 'Chợ nổi tiếng ở trung tâm TP.HCM',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  },

  // Thêm vị trí mới
  createPosition: async (position: Omit<Position, 'id' | 'createdAt' | 'updatedAt'>): Promise<Position> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      ...position,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  // Cập nhật vị trí
  updatePosition: async (position: Position): Promise<Position> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      ...position,
      updatedAt: new Date().toISOString(),
    };
  },

  // Xóa vị trí
  deletePosition: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
  },

  // Lấy vị trí theo ID
  getPositionById: async (id: string): Promise<Position | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Mock data
    const positions = await positionAPI.getPositions();
    return positions.find(p => p.id === id) || null;
  },
};
