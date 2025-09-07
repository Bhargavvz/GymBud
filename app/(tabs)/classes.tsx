import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Search, Filter, Calendar, MapPin } from 'lucide-react-native';
import { ClassCard } from '../../components/molecules/ClassCard';
import { Button } from '../../components/atoms/Button';
import { Modal } from '../../components/atoms/Modal';
import { theme } from '../../constants/theme';
import { GymClass, WorkoutCategory, ExperienceLevel } from '../../types';

// Mock data - replace with actual data from your store
const mockClasses: GymClass[] = [
  {
    id: '1',
    name: 'HIIT Cardio Blast',
    description: 'High-intensity interval training to boost your cardiovascular fitness and burn calories fast.',
    category: 'cardio',
    trainerId: '1',
    trainer: {
      id: '1',
      name: 'Sarah Johnson',
      photo: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg',
      bio: 'Certified HIIT specialist with 8 years experience',
      specialties: ['HIIT', 'Weight Loss', 'Functional Training'],
      certifications: ['NASM-CPT', 'HIIT Certification'],
      rating: 4.9,
      reviewCount: 156,
      yearsExperience: 8,
    },
    duration: 45,
    capacity: 20,
    enrolled: 15,
    waitlist: 2,
    startTime: new Date(2025, 0, 7, 9, 0), // 9:00 AM
    endTime: new Date(2025, 0, 7, 9, 45), // 9:45 AM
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
    description: 'Build muscle and increase strength with compound movements and progressive overload.',
    category: 'strength',
    trainerId: '2',
    trainer: {
      id: '2',
      name: 'Mike Rodriguez',
      photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg',
      bio: 'Powerlifting coach and strength specialist',
      specialties: ['Powerlifting', 'Strength Training', 'Olympic Lifting'],
      certifications: ['NSCA-CSCS', 'USA Weightlifting'],
      rating: 4.8,
      reviewCount: 203,
      yearsExperience: 12,
    },
    duration: 60,
    capacity: 12,
    enrolled: 12,
    waitlist: 5,
    startTime: new Date(2025, 0, 7, 10, 30), // 10:30 AM
    endTime: new Date(2025, 0, 7, 11, 30), // 11:30 AM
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
    trainer: {
      id: '3',
      name: 'Emma Chen',
      photo: 'https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg',
      bio: 'Certified yoga instructor with focus on mindful movement',
      specialties: ['Vinyasa', 'Hatha', 'Meditation'],
      certifications: ['RYT-500', 'Meditation Teacher'],
      rating: 4.9,
      reviewCount: 89,
      yearsExperience: 6,
    },
    duration: 60,
    capacity: 25,
    enrolled: 18,
    waitlist: 0,
    startTime: new Date(2025, 0, 7, 18, 0), // 6:00 PM
    endTime: new Date(2025, 0, 7, 19, 0), // 7:00 PM
    location: 'Studio B',
    equipment: ['Yoga Mats', 'Blocks', 'Straps'],
    difficulty: 'beginner',
    imageUrl: 'https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg',
    status: 'upcoming',
    price: 20,
  },
];

export default function ClassesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WorkoutCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<ExperienceLevel | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const categories = [
    { key: 'all', label: 'All Classes' },
    { key: 'strength', label: 'Strength' },
    { key: 'cardio', label: 'Cardio' },
    { key: 'flexibility', label: 'Yoga & Flexibility' },
    { key: 'sports', label: 'Sports' },
    { key: 'recovery', label: 'Recovery' },
  ];

  const difficulties = [
    { key: 'all', label: 'All Levels' },
    { key: 'beginner', label: 'Beginner' },
    { key: 'intermediate', label: 'Intermediate' },
    { key: 'advanced', label: 'Advanced' },
    { key: 'expert', label: 'Expert' },
  ];

  const filteredClasses = mockClasses.filter(gymClass => {
    const matchesSearch = gymClass.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gymClass.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gymClass.trainer?.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || gymClass.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || gymClass.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handleBookClass = (classId: string) => {
    // Implement booking logic
    console.log('Booking class:', classId);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSearchQuery('');
  };

  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.surface]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.header}
        >
          <Text style={styles.title}>Group Classes</Text>
          <Text style={styles.subtitle}>Find your perfect workout class</Text>
        </MotiView>

        {/* Search and Filter */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
          style={styles.searchContainer}
        >
          <View style={styles.searchBar}>
            <Search size={20} color={theme.colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search classes, trainers..."
              placeholderTextColor={theme.colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setShowFilters(true)}
          >
            <Filter size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        </MotiView>

        {/* Quick Category Filters */}
        <MotiView
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ delay: 400 }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryContainer}
            contentContainerStyle={styles.categoryContent}
          >
            {categories.map((category, index) => (
              <MotiView
                key={category.key}
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 500 + index * 50 }}
              >
                <TouchableOpacity
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.key && styles.activeCategoryChip
                  ]}
                  onPress={() => setSelectedCategory(category.key as any)}
                >
                  <Text style={[
                    styles.categoryChipText,
                    selectedCategory === category.key && styles.activeCategoryChipText
                  ]}>
                    {category.label}
                  </Text>
                </TouchableOpacity>
              </MotiView>
            ))}
          </ScrollView>
        </MotiView>

        {/* Active Filters */}
        {(selectedCategory !== 'all' || selectedDifficulty !== 'all' || searchQuery) && (
          <MotiView
            from={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={styles.activeFiltersContainer}
          >
            <View style={styles.activeFilters}>
              <Text style={styles.activeFiltersText}>
                {filteredClasses.length} classes found
              </Text>
              <TouchableOpacity onPress={clearFilters}>
                <Text style={styles.clearFiltersText}>Clear filters</Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        )}

        {/* Classes List */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {filteredClasses.map((gymClass, index) => (
            <MotiView
              key={gymClass.id}
              from={{ opacity: 0, translateY: 30 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 600 + index * 100 }}
            >
              <ClassCard
                gymClass={gymClass}
                onPress={() => {/* Navigate to class details */}}
                onBook={() => handleBookClass(gymClass.id)}
              />
            </MotiView>
          ))}

          {filteredClasses.length === 0 && (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 600 }}
              style={styles.emptyState}
            >
              <Calendar size={48} color={theme.colors.textMuted} />
              <Text style={styles.emptyStateTitle}>No classes found</Text>
              <Text style={styles.emptyStateText}>
                Try adjusting your search or filters to find more classes.
              </Text>
              <Button
                title="Clear Filters"
                variant="outline"
                onPress={clearFilters}
              />
            </MotiView>
          )}
        </ScrollView>

        {/* Filter Modal */}
        <Modal
          visible={showFilters}
          onClose={() => setShowFilters(false)}
          title="Filter Classes"
          size="lg"
        >
          <View style={styles.filterModal}>
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Difficulty Level</Text>
              <View style={styles.filterOptions}>
                {difficulties.map((difficulty) => (
                  <TouchableOpacity
                    key={difficulty.key}
                    style={[
                      styles.filterOption,
                      selectedDifficulty === difficulty.key && styles.activeFilterOption
                    ]}
                    onPress={() => setSelectedDifficulty(difficulty.key as any)}
                  >
                    <Text style={[
                      styles.filterOptionText,
                      selectedDifficulty === difficulty.key && styles.activeFilterOptionText
                    ]}>
                      {difficulty.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.filterActions}>
              <Button
                title="Clear All"
                variant="outline"
                onPress={clearFilters}
                fullWidth
              />
              <Button
                title="Apply Filters"
                variant="primary"
                onPress={() => setShowFilters(false)}
                fullWidth
              />
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['3xl'],
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
  },
  filterButton: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryContainer: {
    paddingLeft: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  categoryContent: {
    paddingRight: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  categoryChip: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  activeCategoryChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryChipText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  activeCategoryChipText: {
    color: theme.colors.textInverse,
  },
  activeFiltersContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  activeFilters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activeFiltersText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
  },
  clearFiltersText: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing['3xl'],
    gap: theme.spacing.md,
  },
  emptyStateTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    textAlign: 'center',
  },
  emptyStateText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  filterModal: {
    gap: theme.spacing.lg,
  },
  filterSection: {
    gap: theme.spacing.md,
  },
  filterSectionTitle: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.bold,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  filterOption: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  activeFilterOption: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterOptionText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  activeFilterOptionText: {
    color: theme.colors.textInverse,
  },
  filterActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
});
