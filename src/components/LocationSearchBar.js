import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Design';
import LocationService from '../services/LocationService';

const LocationSearchBar = ({
  placeholder = "Buscar localização...",
  onLocationSelect,
  initialValue = "",
  style,
  showCurrentLocation = true
}) => {
  const [searchText, setSearchText] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  useEffect(() => {
    if (searchText.length >= 3) {
      searchPlaces();
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchText]);

  const searchPlaces = async () => {
    setIsLoading(true);
    try {
      const places = await LocationService.searchPlaces(searchText);
      setSuggestions(places);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Erro na busca de locais:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionPress = async (suggestion) => {
    setSearchText(suggestion.description);
    setShowSuggestions(false);
    
    try {
      // Se for um local real do Google Places, obter coordenadas
      if (suggestion.placeId && !suggestion.placeId.startsWith('mock_')) {
        const placeDetails = await LocationService.getPlaceDetails(suggestion.placeId);
        if (placeDetails && onLocationSelect) {
          onLocationSelect({
            ...placeDetails,
            address: suggestion.description
          });
        }
      } else {
        // Para dados mock, fazer geocodificação
        const location = await LocationService.geocode(suggestion.description);
        if (location && onLocationSelect) {
          onLocationSelect({
            ...location,
            address: suggestion.description
          });
        }
      }
    } catch (error) {
      console.error('Erro ao selecionar localização:', error);
    }
  };

  const getCurrentLocation = async () => {
    setIsGettingLocation(true);
    try {
      const location = await LocationService.getCurrentLocation();
      const address = await LocationService.reverseGeocode(
        location.latitude,
        location.longitude
      );
      
      if (address) {
        setSearchText(address.fullAddress);
        if (onLocationSelect) {
          onLocationSelect({
            ...location,
            ...address,
            address: address.fullAddress
          });
        }
      }
    } catch (error) {
      console.error('Erro ao obter localização atual:', error);
    } finally {
      setIsGettingLocation(false);
    }
  };

  const renderSuggestion = ({ item }) => (
    <TouchableOpacity
      style={styles.suggestionItem}
      onPress={() => handleSuggestionPress(item)}
    >
      <Ionicons name="location-outline" size={20} color={Colors.text.secondary} />
      <View style={styles.suggestionText}>
        <Text style={styles.suggestionMain}>{item.mainText}</Text>
        {item.secondaryText && (
          <Text style={styles.suggestionSecondary}>{item.secondaryText}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, style]}>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color={Colors.text.secondary} />
        
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={Colors.text.secondary}
          value={searchText}
          onChangeText={setSearchText}
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
        />

        {isLoading && (
          <ActivityIndicator size="small" color={Colors.primary} />
        )}

        {showCurrentLocation && (
          <TouchableOpacity
            style={styles.currentLocationButton}
            onPress={getCurrentLocation}
            disabled={isGettingLocation}
          >
            {isGettingLocation ? (
              <ActivityIndicator size="small" color={Colors.primary} />
            ) : (
              <Ionicons name="locate-outline" size={20} color={Colors.primary} />
            )}
          </TouchableOpacity>
        )}

        {searchText.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => {
              setSearchText('');
              setSuggestions([]);
              setShowSuggestions(false);
            }}
          >
            <Ionicons name="close-circle" size={20} color={Colors.text.secondary} />
          </TouchableOpacity>
        )}
      </View>

      <Modal
        visible={showSuggestions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuggestions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSuggestions(false)}
        >
          <View style={styles.suggestionsContainer}>
            <FlatList
              data={suggestions}
              renderItem={renderSuggestion}
              keyExtractor={(item) => item.placeId || item.description}
              style={styles.suggestionsList}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: Colors.text.primary,
  },
  currentLocationButton: {
    marginLeft: 8,
    padding: 4,
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-start',
    paddingTop: 100,
  },
  suggestionsContainer: {
    backgroundColor: Colors.background.primary,
    marginHorizontal: 20,
    borderRadius: 12,
    maxHeight: 300,
    elevation: 8,
    shadowColor: Colors.shadow.color,
    shadowOffset: Colors.shadow.offset,
    shadowOpacity: Colors.shadow.opacity,
    shadowRadius: Colors.shadow.radius,
  },
  suggestionsList: {
    padding: 8,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  suggestionText: {
    flex: 1,
    marginLeft: 12,
  },
  suggestionMain: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text.primary,
  },
  suggestionSecondary: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 2,
  },
});

export default LocationSearchBar;
