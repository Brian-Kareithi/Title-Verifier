import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { Image as ExpoImage } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// Custom SimilarityIndicator component implementation
function SimilarityIndicator({ value }: { value: number }) {
  const percentage = Math.round(value * 100);
  let color = '#4CAF50'; // Green for low similarity
  
  if (value > 0.7) {
    color = '#FF5252'; // Red for high similarity
  } else if (value > 0.4) {
    color = '#FF9800'; // Orange for medium similarity
  }

  return (
    <View style={similarityStyles.container}>
      <View style={similarityStyles.barContainer}>
        <View 
          style={[
            similarityStyles.progressBar, 
            { width: `${percentage}%`, backgroundColor: color }
          ]} 
        />
      </View>
      <Text style={similarityStyles.percentageText}>
        {percentage}% similar
      </Text>
    </View>
  );
}

const similarityStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    minWidth: 70,
  },
});

export default function VerifyScreen() {
  const [title, setTitle] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [documentResults, setDocumentResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [infoVisible, setInfoVisible] = useState<string | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSearch = () => {
    if (!title.trim()) {
      setError('Please enter a project title');
      return;
    }
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      setResults([
        {
          id: '1',
          title: 'Library Management System',
          student: 'John Doe',
          year: 2022,
          department: 'Computer Science',
          similarity: 0.85,
        },
        {
          id: '2',
          title: 'Management System for Libraries',
          student: 'Jane Smith',
          year: 2021,
          department: 'Information Technology',
          similarity: 0.78,
        },
      ]);
      setIsLoading(false);
    }, 1500);
  };

  const handleDocumentUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      });

      if (result.type === 'success') {
        setSelectedDoc(result);
        setError(null);
      } else {
        setSelectedDoc(null);
      }
    } catch (error) {
      console.error('Document picker error:', error);
      setError('Failed to select document. Please try again.');
    }
  };

  const handleCheckSimilarity = () => {
    if (!selectedDoc) {
      setError('Please select a document first');
      return;
    }
    setError(null);
    analyzeDocument(selectedDoc.uri);
  };

  const analyzeDocument = async (uri: string) => {
    setIsAnalyzing(true);
    setDocumentResults([]);
    
    try {
      // In a real app, you would upload to your backend for analysis
      // For demo purposes, we'll simulate analysis
      await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Simulate API call to analyze document
      setTimeout(() => {
        setDocumentResults([
          {
            id: 'doc1',
            title: 'Document Analysis Results',
            objectives: 'Library management, User authentication, Book tracking',
            similarity: 0.72,
            matches: [
              {
                id: '1',
                title: 'Library Management System',
                similarity: 0.72
              },
              {
                id: '3',
                title: 'Digital Library Solution',
                similarity: 0.65
              }
            ]
          }
        ]);
        setIsAnalyzing(false);
      }, 2000);
    } catch (error) {
      console.error('Document analysis error:', error);
      setError('Failed to analyze document. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Settings Icon */}
      <TouchableOpacity
        style={styles.settingsIcon}
        onPress={() => router.push('/settings')}
      >
        <MaterialIcons name="settings" size={28} color="#0C2340" />
      </TouchableOpacity>

      {/* Header Image */}
      <View style={styles.imageWrapper}>
        <ExpoImage
          source={require('../assets/avatar.jpeg')}
          style={styles.headerImage}
          contentFit="contain"
        />
      </View>

      <View style={styles.inner}>
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Verify Project Title
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.inputContainer}>
            <FontAwesome name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your project title..."
              placeholderTextColor="#999"
              value={title}
              onChangeText={setTitle}
              onSubmitEditing={handleSearch}
            />
          </View>

          {error && !selectedDoc && (
            <Text style={styles.errorText}>{error}</Text>
          )}

          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={isLoading}
          >
            <MaterialIcons
              name={isLoading ? 'hourglass-empty' : 'search'}
              size={24}
              color="#fff"
            />
            <Text style={styles.searchButtonText}>
              {isLoading ? 'Verifying...' : 'Verify'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Document Upload Section */}
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>
            Or upload your document
          </Text>
          
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={handleDocumentUpload}
            disabled={isAnalyzing}
          >
            <MaterialIcons
              name={selectedDoc ? 'description' : 'upload'}
              size={24}
              color="#0C2340"
            />
            <Text style={styles.uploadButtonText}>
              {selectedDoc ? 'Change Document' : 'Choose Document'}
            </Text>
          </TouchableOpacity>

          {selectedDoc && (
            <View style={styles.uploadedSection}>
              <View style={styles.uploadedDocContainer}>
                <MaterialIcons name="description" size={20} color="#0C2340" />
                <Text style={styles.uploadedDocText} numberOfLines={1}>
                  {selectedDoc.name}
                </Text>
              </View>

              {error && selectedDoc && (
                <Text style={styles.errorText}>{error}</Text>
              )}

              <TouchableOpacity
                style={styles.checkSimilarityButton}
                onPress={handleCheckSimilarity}
                disabled={isAnalyzing}
              >
                <MaterialIcons
                  name={isAnalyzing ? 'hourglass-empty' : 'compare'}
                  size={24}
                  color="#fff"
                />
                <Text style={styles.checkSimilarityButtonText}>
                  {isAnalyzing ? 'Analyzing...' : 'Check Similarity'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {isAnalyzing && (
            <View style={styles.analyzingContainer}>
              <ActivityIndicator size="small" color="#0C2340" />
              <Text style={styles.analyzingText}>
                Analyzing document...
              </Text>
            </View>
          )}
        </View>

        {/* Document Analysis Results */}
        {documentResults.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Document Analysis Results
            </Text>

            {documentResults.map((result) => (
              <View key={result.id} style={styles.documentCard}>
                <Text style={styles.documentTitle}>
                  Key Research Objectives:
                </Text>
                <Text style={styles.documentText}>
                  {result.objectives}
                </Text>
                <SimilarityIndicator value={result.similarity} />

                <Text style={styles.matchesTitle}>
                  Similar Projects:
                </Text>
                {result.matches.map((match: any) => (
                  <View key={match.id} style={styles.matchItem}>
                    <Text style={styles.matchText}>
                      {match.title} ({Math.round(match.similarity * 100)}% similar)
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Title Search Results */}
        {results.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Similar Projects Found
            </Text>

            {results.map((project) => (
              <View key={project.id} style={styles.projectCard}>
                <View style={styles.projectHeader}>
                  <Text style={styles.projectTitle}>
                    {project.title}
                  </Text>
                  <TouchableOpacity onPress={() => setInfoVisible(project.id)}>
                    <MaterialIcons name="info-outline" size={20} color="#0C2340" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.projectMeta}>
                  {project.department} • {project.year} • {project.student}
                </Text>
                <SimilarityIndicator value={project.similarity} />
              </View>
            ))}
          </View>
        )}

        {/* No Results */}
        {results.length === 0 && documentResults.length === 0 && !isLoading && !isAnalyzing && title && (
          <View style={styles.noResults}>
            <MaterialIcons name="check-circle" size={48} color="#4CAF50" />
            <Text style={styles.noResultsText}>
              No similar projects found. Your title appears to be unique!
            </Text>
          </View>
        )}
      </View>

      {/* Info Modal */}
      <Modal visible={!!infoVisible} animationType="fade" transparent>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Project Info</Text>
            <Text style={styles.modalText}>
              This project was flagged as similar based on keyword and structure similarity.
            </Text>
            <Text style={styles.modalText}>
              Please revise your title if your similarity score is above 0.7.
            </Text>
            <TouchableOpacity
              onPress={() => setInfoVisible(null)}
              style={styles.modalCloseButton}>
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageWrapper: {
    width: '100%',
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  headerImage: {
    width: 220,
    height: 150,
    resizeMode: 'contain',
  },
  settingsIcon: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  inner: {
    padding: 16,
  },
  titleContainer: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0C2340',
    textAlign: 'center',
  },
  searchContainer: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C2340',
    borderRadius: 12,
    paddingVertical: 14,
  },
  searchButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    marginTop: 16,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#0C2340',
    textAlign: 'center',
  },
  projectCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  projectMeta: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  noResults: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    marginTop: 24,
  },
  noResultsText: {
    marginTop: 16,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0C2340',
    marginBottom: 12,
  },
  modalText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 8,
  },
  modalCloseButton: {
    marginTop: 16,
    alignSelf: 'flex-end',
  },
  modalCloseText: {
    color: '#0C2340',
    fontWeight: 'bold',
  },
  uploadSection: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#0C2340',
    textAlign: 'center',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#0C2340',
  },
  uploadButtonText: {
    marginLeft: 8,
    color: '#0C2340',
    fontWeight: 'bold',
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  analyzingText: {
    marginLeft: 8,
    color: '#666',
    fontSize: 14,
  },
  documentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  documentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  documentText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  matchesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  matchItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  matchText: {
    fontSize: 14,
    color: '#666',
  },
  uploadedDocContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  uploadedDocText: {
    marginLeft: 8,
    color: '#666',
    flexShrink: 1,
    fontSize: 14,
  },
  uploadedSection: {
    marginTop: 12,
  },
  checkSimilarityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C2340',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 12,
  },
  checkSimilarityButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
});