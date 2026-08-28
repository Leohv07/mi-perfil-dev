import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Skill = {
  id: string;
  label: string;
};

const SKILLS: Skill[] = [
  { id: '1', label: 'Fútbol' },
  { id: '2', label: 'Trabajo en equipo' },
  { id: '3', label: 'Liderazgo' },
];

export default function App() {
  const [likes, setLikes] = useState<number>(0);

  const handleLike = (): void => {
    setLikes((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={require('./assets/foto.jpeg')}
          style={styles.avatar}
          accessibilityLabel="Foto de perfil"
        />

        <Text style={styles.name}>Leonardo Hernández</Text>
        <Text style={styles.role}>Estudiante de Ingeniería de Sistemas</Text>

        <Text style={styles.bio}>
          A pocos semestres de graduarme, con ganas de seguir aprendiendo y
          sin perderme un partido de fútbol del Junior de Barranquilla.
        </Text>

        <Text style={styles.sectionTitle}>Habilidades favoritas</Text>
        <View style={styles.badgeContainer}>
          {SKILLS.map((skill) => (
            <View key={skill.id} style={styles.badge}>
              <Text style={styles.badgeText}>{skill.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.likesContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.likeButton,
              pressed && styles.likeButtonPressed,
            ]}
            onPress={handleLike}
            accessibilityRole="button"
            accessibilityLabel="Dar like"
          >
            <Text style={styles.likeButtonText}>❤️ Me gusta</Text>
          </Pressable>
          <Text style={styles.likeCount}>{likes} me gusta</Text>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#6c5ce7',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1c1c1e',
  },
  role: {
    fontSize: 16,
    color: '#6c5ce7',
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 16,
  },
  bio: {
    fontSize: 14,
    color: '#3a3a3c',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1c1c1e',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 32,
  },
  badge: {
    backgroundColor: '#6c5ce7',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  likesContainer: {
    alignItems: 'center',
    gap: 8,
  },
  likeButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  likeButtonPressed: {
    backgroundColor: '#f0eefe',
    transform: [{ scale: 0.97 }],
  },
  likeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  likeCount: {
    fontSize: 14,
    color: '#6a6a6e',
  },
});