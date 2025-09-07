import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { Search, Filter, Star, Award, Instagram } from 'lucide-react-native';
import { TrainerCard } from '../../components/molecules/TrainerCard';
import { Button } from '../../components/atoms/Button';
import { Modal } from '../../components/atoms/Modal';
import { theme } from '../../constants/theme';
import { Trainer } from '../../types';

// Mock data - replace with actual data from your store
const mockTrainers: Trainer[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    photo: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg',
    bio: 'Certified HIIT specialist with 8 years of experience helping clients achieve their fitness goals through high-intensity training and personalized nutrition guidance.',
    specialties: ['HIIT', 'Weight Loss', 'Functional Training', 'Nutrition Coaching'],
    certifications: ['NASM-CPT', 'HIIT Certification', 'Precision Nutrition L1'],
    rating: 4.9,
    reviewCount: 156,
    yearsExperience: 8,
    instagramHandle: '@sarahjfit',
  },
  {
    id: '2',
    name: 'Mike Rodriguez',
    photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg',
    bio: 'Former competitive powerlifter turned personal trainer. Specializes in strength training and helping clients build muscle and increase their lifts safely.',
    specialties: ['Powerlifting', 'Strength Training', 'Olympic Lifting', 'Muscle Building'],
    certifications: ['NSCA-CSCS', 'USA Weightlifting L2', 'Precision Nutrition L1'],
    rating: 4.8,
    reviewCount: 203,
    yearsExperience: 12,
    instagramHandle: '@mikelifts',
  },
  {
    id: '3',
    name: 'Emma Chen',
    photo: 'https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg',
    bio: 'Yoga instructor and mindfulness coach dedicated to helping clients find balance through movement, breath, and meditation practices.',
    specialties: ['Vinyasa Yoga', 'Hatha Yoga', 'Meditation', 'Flexibility Training'],
    certifications: ['RYT-500', 'Meditation Teacher Training', 'Yin Yoga Certification'],
    rating: 4.9,
    reviewCount: 89,
    yearsExperience: 6,
    instagramHandle: '@emmayogaflow',
  },
  {
    id: '4',
    name: 'James Wilson',
    photo: 'https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg',
    bio: 'Former professional athlete turned trainer. Specializes in sports performance and injury prevention through functional movement patterns.',
    specialties: ['Sports Performance', 'Injury Prevention', 'Functional Movement', 'Athletic Training'],
    certifications: ['CSCS', 'FMS Level 2', 'SFMA', 'TRX Certification'],
    rating: 4.7,
    reviewCount: 134,
    yearsExperience: 10,
    instagramHandle: '@jamesfitpro',
  },
  {
    id: '5',
    name: 'Lisa Martinez',
    photo: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg',
    bio: 'Dance fitness instructor bringing energy and fun to every workout. Specializes in dance cardio, Zumba, and group fitness classes.',
    specialties: ['Dance Fitness', 'Zumba', 'Group Fitness', 'Cardio Training'],
    certifications: ['Zumba Instructor', 'Group Fitness Certification', 'Dance Fitness Specialist'],
    rating: 4.8,
    reviewCount: 201,
    yearsExperience: 7,
    instagramHandle: '@lisadancefits',
  },
];

export default function TrainersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'reviews'>('rating');
  const [showFilters, setShowFilters] = useState(false);

  // Get all unique specialties
  const allSpecialties = ['all', ...new Set(mockTrainers.flatMap(trainer => trainer.specialties))];

  const filteredTrainers = mockTrainers
    .filter(trainer => {
      const matchesSearch = trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           trainer.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           trainer.specialties.some(specialty => 
                             specialty.toLowerCase().includes(searchQuery.toLowerCase())
                           );
      
      const matchesSpecialty = selectedSpecialty === 'all' || 
                              trainer.specialties.includes(selectedSpecialty);

      return matchesSearch && matchesSpecialty;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'experience':
          return b.yearsExperience - a.yearsExperience;
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

  const clearFilters = () => {
    setSelectedSpecialty('all');
    setSearchQuery('');
    setSortBy('rating');
  };

  const handleBookTrainer = (trainerId: string) => {
    // Implement booking logic
    console.log('Booking trainer:', trainerId);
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
          <Text style={styles.title}>Personal Trainers</Text>
          <Text style={styles.subtitle}>Find your perfect fitness coach</Text>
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
              placeholder="Search trainers, specialties..."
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

        {/* Quick Stats */}
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 300 }}
          style={styles.statsContainer}
        >
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{mockTrainers.length}</Text>
            <Text style={styles.statLabel}>Expert Trainers</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>1000+</Text>
            <Text style={styles.statLabel}>Success Stories</Text>
          </View>
        </MotiView>

        {/* Sort Options */}
        <MotiView
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ delay: 400 }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.sortContainer}
            contentContainerStyle={styles.sortContent}
          >
            {[
              { key: 'rating', label: 'Highest Rated' },
              { key: 'experience', label: 'Most Experience' },
              { key: 'reviews', label: 'Most Reviews' },
            ].map((option, index) => (
              <MotiView
                key={option.key}
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 450 + index * 50 }}
              >
                <TouchableOpacity
                  style={[
                    styles.sortChip,
                    sortBy === option.key && styles.activeSortChip
                  ]}
                  onPress={() => setSortBy(option.key as any)}
                >
                  <Text style={[
                    styles.sortChipText,
                    sortBy === option.key && styles.activeSortChipText
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              </MotiView>
            ))}
          </ScrollView>
        </MotiView>

        {/* Active Filters */}
        {(selectedSpecialty !== 'all' || searchQuery) && (
          <MotiView
            from={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={styles.activeFiltersContainer}
          >
            <View style={styles.activeFilters}>
              <Text style={styles.activeFiltersText}>
                {filteredTrainers.length} trainers found
              </Text>
              <TouchableOpacity onPress={clearFilters}>
                <Text style={styles.clearFiltersText}>Clear filters</Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        )}

        {/* Trainers List */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {filteredTrainers.map((trainer, index) => (
            <MotiView
              key={trainer.id}
              from={{ opacity: 0, translateY: 30 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 600 + index * 100 }}
            >
              <TrainerCard
                trainer={trainer}
                onPress={() => {/* Navigate to trainer details */}}
                onBook={() => handleBookTrainer(trainer.id)}
              />
            </MotiView>
          ))}

          {filteredTrainers.length === 0 && (
            <MotiView
              from={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 600 }}
              style={styles.emptyState}
            >
              <Award size={48} color={theme.colors.textMuted} />
              <Text style={styles.emptyStateTitle}>No trainers found</Text>
              <Text style={styles.emptyStateText}>
                Try adjusting your search or filters to find more trainers.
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
          title="Filter Trainers"
          size="lg"
        >
          <View style={styles.filterModal}>
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Specialties</Text>
              <ScrollView
                style={styles.specialtyScrollView}
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.filterOptions}>
                  {allSpecialties.map((specialty) => (
                    <TouchableOpacity
                      key={specialty}
                      style={[
                        styles.filterOption,
                        selectedSpecialty === specialty && styles.activeFilterOption
                      ]}
                      onPress={() => setSelectedSpecialty(specialty)}
                    >
                      <Text style={[
                        styles.filterOptionText,
                        selectedSpecialty === specialty && styles.activeFilterOptionText
                      ]}>
                        {specialty === 'all' ? 'All Specialties' : specialty}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  statNumber: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontFamily: theme.typography.fontFamily.bold,
  },
  statLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.regular,
    marginTop: theme.spacing.xs,
  },
  sortContainer: {
    paddingLeft: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  sortContent: {
    paddingRight: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  sortChip: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  activeSortChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  sortChipText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
  },
  activeSortChipText: {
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
  specialtyScrollView: {
    maxHeight: 200,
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
