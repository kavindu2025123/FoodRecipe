import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    StyleSheet,
  } from "react-native";
  import React from "react";
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
  import { useNavigation } from "@react-navigation/native";
  import { useDispatch, useSelector } from "react-redux";
  import { toggleFavorite } from "../redux/favoritesSlice";
  
  export default function RecipeDetailScreen(props) {
    const recipe = props.route.params;
  
    const dispatch = useDispatch();
  
    const favoriterecipes = useSelector(
      (state) => state.favorites.favoriterecipes
    );
  
    const isFavourite = favoriterecipes?.some(
      (favrecipe) => favrecipe.idFood === recipe.idFood
    );
  
    const navigation = useNavigation();
  
    const handleToggleFavorite = () => {
      dispatch(toggleFavorite(recipe));
    };
  
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Recipe Image */}
        <View style={styles.imageContainer} testID="imageContainer">
          <Image
            source={{ uri: recipe.recipeImage }}
            style={styles.recipeImage}
          />
        </View>
  
        {/* Top Buttons */}
        <View style={styles.topButtonsContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
  
          <TouchableOpacity
            onPress={handleToggleFavorite}
            style={styles.favoriteButton}
          >
            <Text style={styles.favoriteButtonText}>
              {isFavourite ? "♥" : "♡"}
            </Text>
          </TouchableOpacity>
        </View>
  
        {/* Content */}
        <View style={styles.contentContainer}>
          {/* Recipe Details */}
          <View
            style={styles.recipeDetailsContainer}
            testID="recipeDetailsContainer"
          >
            <Text style={styles.recipeTitle} testID="recipeTitle">
              {recipe.recipeName}
            </Text>
  
            <Text style={styles.recipeCategory} testID="recipeCategory">
              {recipe.recipeCategory}
            </Text>
          </View>
  
          {/* Misc Info */}
          <View style={styles.miscContainer} testID="miscContainer">
            <View style={styles.miscItem}>
              <Text style={styles.miscIcon}>🕒</Text>
              <Text style={styles.miscText}>35 Mins</Text>
            </View>
  
            <View style={styles.miscItem}>
              <Text style={styles.miscIcon}>👥</Text>
              <Text style={styles.miscText}>03 Servings</Text>
            </View>
  
            <View style={styles.miscItem}>
              <Text style={styles.miscIcon}>🔥</Text>
              <Text style={styles.miscText}>103 Cal</Text>
            </View>
  
            <View style={styles.miscItem}>
              <Text style={styles.miscIcon}>🎚️</Text>
              <Text style={styles.miscText}>Medium</Text>
            </View>
          </View>
  
          {/* Ingredients Section */}
          <View style={styles.sectionContainer} testID="sectionContainer">
            <Text style={styles.sectionTitle}>Ingredients</Text>
  
            <View style={styles.ingredientsList} testID="ingredientsList">
              {recipe.ingredients?.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <View style={styles.ingredientBullet} />
  
                  <Text style={styles.ingredientText}>
                    {ingredient.ingredientName} - {ingredient.measure}
                  </Text>
                </View>
              ))}
            </View>
          </View>
  
          {/* Instructions Section */}
          <View style={styles.sectionContainer} testID="sectionContainer">
            <Text style={styles.sectionTitle}>Instructions</Text>
  
            <Text style={styles.instructionsText}>
              {recipe.recipeInstructions}
            </Text>
          </View>
        </View>
      </ScrollView>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: "white",
      flex: 1,
    },
  
    scrollContent: {
      paddingBottom: 30,
    },
  
    imageContainer: {
      flexDirection: "row",
      justifyContent: "center",
    },
  
    recipeImage: {
      width: wp(98),
      height: hp(40),
      borderRadius: 20,
      borderBottomLeftRadius: 25,
      borderBottomRightRadius: 25,
      marginTop: 4,
    },
  
    topButtonsContainer: {
      width: "100%",
      position: "absolute",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: hp(4),
    },
  
    backButton: {
      padding: 10,
      borderRadius: 20,
      backgroundColor: "white",
      marginLeft: wp(5),
    },
  
    backButtonText: {
      fontSize: hp(2),
      color: "#333",
      fontWeight: "bold",
    },
  
    favoriteButton: {
      padding: 10,
      borderRadius: 20,
      backgroundColor: "white",
      marginRight: wp(5),
    },
  
    favoriteButtonText: {
      fontSize: hp(3),
      color: "red",
    },
  
    contentContainer: {
      paddingHorizontal: wp(4),
      paddingTop: hp(3),
    },
  
    recipeDetailsContainer: {
      marginBottom: hp(2),
    },
  
    recipeTitle: {
      fontSize: hp(3.2),
      fontWeight: "bold",
      color: "#333",
    },
  
    recipeCategory: {
      fontSize: hp(2),
      color: "#777",
      marginTop: hp(0.5),
    },
  
    miscContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: hp(3),
    },
  
    miscItem: {
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      paddingVertical: hp(1),
      paddingHorizontal: wp(2),
      borderRadius: 12,
      width: wp(20),
    },
  
    miscIcon: {
      fontSize: hp(3),
      marginBottom: hp(0.5),
    },
  
    miscText: {
      fontSize: hp(1.5),
      fontWeight: "600",
      textAlign: "center",
    },
  
    sectionContainer: {
      marginBottom: hp(3),
    },
  
    sectionTitle: {
      fontSize: hp(2.7),
      fontWeight: "bold",
      color: "#333",
      marginBottom: hp(1.5),
    },
  
    ingredientsList: {
      gap: hp(1),
    },
  
    ingredientItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#FFF9E1",
      padding: 10,
      borderRadius: 10,
    },
  
    ingredientBullet: {
      width: hp(1.5),
      height: hp(1.5),
      borderRadius: hp(1),
      backgroundColor: "#F59E0B",
      marginRight: wp(3),
    },
  
    ingredientText: {
      fontSize: hp(1.9),
      color: "#333",
      flexShrink: 1,
    },
  
    instructionsText: {
      fontSize: hp(2),
      color: "#444",
      lineHeight: hp(3),
      textAlign: "justify",
    },
  });