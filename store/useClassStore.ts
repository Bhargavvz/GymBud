import { create } from 'zustand';
import { GymClass, ClassBooking, Trainer } from '../types';

interface ClassState {
  classes: GymClass[];
  bookings: ClassBooking[];
  trainers: Trainer[];
  isLoading: boolean;
  bookClass: (classId: string) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
  getClassesByTrainer: (trainerId: string) => GymClass[];
  getUpcomingClasses: () => GymClass[];
  getBookedClasses: () => GymClass[];
}

// Mock data
const mockTrainers: Trainer[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    photo: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg',
    bio: 'Certified HIIT specialist with 8 years of experience helping clients achieve their fitness goals.',
    specialties: ['HIIT', 'Weight Loss', 'Functional Training'],
    certifications: ['NASM-CPT', 'HIIT Certification'],
    rating: 4.9,
    reviewCount: 156,
    yearsExperience: 8,
    instagramHandle: '@sarahjfit',
  },
  {
    id: '2',
    name: 'Mike Rodriguez',
    photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg',
    bio: 'Former competitive powerlifter turned personal trainer specializing in strength training.',
    specialties: ['Powerlifting', 'Strength Training', 'Olympic Lifting'],
    certifications: ['NSCA-CSCS', 'USA Weightlifting'],
    rating: 4.8,
    reviewCount: 203,
    yearsExperience: 12,
    instagramHandle: '@mikelifts',
  },
  {
    id: '3',
    name: 'Emma Chen',
    photo: 'https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg',
    bio: 'Yoga instructor and mindfulness coach dedicated to helping clients find balance.',
    specialties: ['Vinyasa Yoga', 'Hatha Yoga', 'Meditation'],
    certifications: ['RYT-500', 'Meditation Teacher Training'],
    rating: 4.9,
    reviewCount: 89,
    yearsExperience: 6,
    instagramHandle: '@emmayogaflow',
  },
];

const mockClasses: GymClass[] = [
  {
    id: '1',
    name: 'HIIT Cardio Blast',
    description: 'High-intensity interval training to boost your cardiovascular fitness and burn calories fast.',
    category: 'cardio',
    trainerId: '1',
    trainer: mockTrainers[0],
    duration: 45,
    capacity: 20,
    enrolled: 15,
    waitlist: 2,
    startTime: new Date(2025, 0, 7, 9, 0),
    endTime: new Date(2025, 0, 7, 9, 45),
    location: 'Studio A',
    equipment: ['Dumbbells', 'Kettlebells', 'Exercise Mats'],
    difficulty: 'intermediate',
    imageUrl: 'https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg',
    status: 'upcoming',
    price: 25,
  },
  {
    id: '2',
    name: 'Strength & Power',
    description: 'Build muscle and increase strength with compound movements.',
    category: 'strength',
    trainerId: '2',
    trainer: mockTrainers[1],
    duration: 60,
    capacity: 12,
    enrolled: 12,
    waitlist: 5,
    startTime: new Date(2025, 0, 7, 10, 30),
    endTime: new Date(2025, 0, 7, 11, 30),
    location: 'Weight Room',
    equipment: ['Barbells', 'Olympic Plates', 'Power Rack'],
    difficulty: 'advanced',
    imageUrl: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg',
    status: 'upcoming',
    price: 35,
  },
  {
    id: '3',
    name: 'Yoga Flow',
    description: 'Flowing sequences to improve flexibility, balance, and mindfulness.',
    category: 'flexibility',
    trainerId: '3',
    trainer: mockTrainers[2],
    duration: 60,
    capacity: 25,
    enrolled: 18,
    waitlist: 0,
    startTime: new Date(2025, 0, 7, 18, 0),
    endTime: new Date(2025, 0, 7, 19, 0),
    location: 'Studio B',
    equipment: ['Yoga Mats', 'Blocks', 'Straps'],
    difficulty: 'beginner',
    imageUrl: 'https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg',
    status: 'upcoming',
    price: 20,
  },
];

export const useClassStore = create<ClassState>((set, get) => ({
  classes: mockClasses,
  bookings: [],
  trainers: mockTrainers,
  isLoading: false,

  bookClass: async (classId: string) => {
    set({ isLoading: true });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newBooking: ClassBooking = {
        id: Math.random().toString(),
        userId: 'current-user-id',
        classId,
        bookingTime: new Date(),
        status: 'confirmed',
        checkedIn: false,
      };

      set(state => ({
        bookings: [...state.bookings, newBooking],
        classes: state.classes.map(gymClass => 
          gymClass.id === classId 
            ? { ...gymClass, enrolled: gymClass.enrolled + 1 }
            : gymClass
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  cancelBooking: async (bookingId: string) => {
    set({ isLoading: true });
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const booking = get().bookings.find(b => b.id === bookingId);
      if (booking) {
        set(state => ({
          bookings: state.bookings.filter(b => b.id !== bookingId),
          classes: state.classes.map(gymClass => 
            gymClass.id === booking.classId 
              ? { ...gymClass, enrolled: gymClass.enrolled - 1 }
              : gymClass
          ),
          isLoading: false,
        }));
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  getClassesByTrainer: (trainerId: string) => {
    return get().classes.filter(gymClass => gymClass.trainerId === trainerId);
  },

  getUpcomingClasses: () => {
    const now = new Date();
    return get().classes.filter(gymClass => gymClass.startTime > now);
  },

  getBookedClasses: () => {
    const { classes, bookings } = get();
    const bookedClassIds = bookings
      .filter(booking => booking.status === 'confirmed')
      .map(booking => booking.classId);
    
    return classes.filter(gymClass => bookedClassIds.includes(gymClass.id));
  },
}));
