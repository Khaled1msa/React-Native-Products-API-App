import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const palette = {
  background: "#F5EFE6",
  surface: "#FFF9F1",
  surfaceStrong: "#17342E",
  text: "#18211E",
  textSoft: "#5A635F",
  accent: "#D96F4A",
  accentSoft: "#F1D2B7",
  border: "#E1D7CA",
  gold: "#C8A96B",
  success: "#2D7B57",
};

const fonts = Platform.select({
  ios: {
    display: "Georgia",
    body: "Avenir Next",
    bodyBold: "Avenir Next Demi Bold",
  },
  android: {
    display: "serif",
    body: "sans-serif",
    bodyBold: "sans-serif-medium",
  },
  default: {
    display: "serif",
    body: "sans-serif",
    bodyBold: "sans-serif",
  },
});

const formatPrice = (value) => `$${value}`;

const titleCase = (value) =>
  value
    ? value.replace(/\b\w/g, (letter) => letter.toUpperCase()).replace(/-/g, " ")
    : "Curated Pick";

function BackgroundDecor() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />
      <View style={styles.gridAccent} />
    </View>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data.products ?? []);
    } catch (fetchError) {
      console.log("Error:", fetchError);
      setError("We could not load the collection right now.");
    } finally {
      setLoading(false);
    }
  };

  const openProductDetails = async (id) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      setSelectedProduct(data);
    } catch (fetchError) {
      console.log("Error:", fetchError);
      setError("This product is unavailable for preview at the moment.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <View style={styles.screen}>
          <BackgroundDecor />
          <View style={styles.loadingCard}>
            <Text style={styles.loadingEyebrow}>Preparing the shop floor</Text>
            <ActivityIndicator size="large" color={palette.accent} />
            <Text style={styles.loadingText}>Loading curated products...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (selectedProduct) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <View style={styles.screen}>
          <BackgroundDecor />

          <ScrollView
            contentContainerStyle={styles.detailScrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.detailHero}>
              <Image
                source={{ uri: selectedProduct.thumbnail }}
                style={styles.detailImage}
              />
              <View style={styles.detailCard}>
                <Text style={styles.detailCategory}>
                  {titleCase(selectedProduct.category)}
                </Text>
                <Text style={styles.detailTitle}>{selectedProduct.title}</Text>

                <View style={styles.detailPriceRow}>
                  <Text style={styles.detailPrice}>
                    {formatPrice(selectedProduct.price)}
                  </Text>
                  <View style={styles.ratingPill}>
                    <Text style={styles.ratingText}>
                      {selectedProduct.rating
                        ? `★ ${selectedProduct.rating.toFixed(1)}`
                        : "Featured"}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.detailPanel}>
              <View style={styles.metaRow}>
                <View style={styles.metaCard}>
                  <Text style={styles.metaLabel}>Brand</Text>
                  <Text style={styles.metaValue}>
                    {selectedProduct.brand || "Independent Label"}
                  </Text>
                </View>
                <View style={styles.metaCard}>
                  <Text style={styles.metaLabel}>Stock</Text>
                  <Text style={styles.metaValue}>
                    {selectedProduct.stock ?? "N/A"} pieces
                  </Text>
                </View>
              </View>

              <Text style={styles.sectionLabel}>Why it stands out</Text>
              <Text style={styles.detailDescription}>
                {selectedProduct.description}
              </Text>

              <View style={styles.calloutCard}>
                <Text style={styles.calloutTitle}>Styling note</Text>
                <Text style={styles.calloutText}>
                  Clean presentation, warm tones, and a prominent product image
                  make this screen feel closer to a boutique catalog than a basic
                  app list.
                </Text>
              </View>

              <View style={styles.detailActions}>
                <Pressable
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={() => setSelectedProduct(null)}
                >
                  <Text style={styles.secondaryButtonText}>Back to list</Text>
                </Pressable>

                <View style={styles.primaryBadge}>
                  <Text style={styles.primaryBadgeText}>Fresh pick</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <BackgroundDecor />

        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.heroSection}>
              <Text style={styles.eyebrow}>Curated Drop</Text>
              <Text style={styles.heroTitle}>
                Shopping that feels designed, not dumped into a list.
              </Text>
              <Text style={styles.heroSubtitle}>
                Browse a tighter, warmer storefront with clearer hierarchy and a
                more premium product rhythm.
              </Text>

              <View style={styles.heroPills}>
                <View style={styles.heroPill}>
                  <Text style={styles.heroPillValue}>{products.length}</Text>
                  <Text style={styles.heroPillLabel}>items live</Text>
                </View>
                <View style={styles.heroPill}>
                  <Text style={styles.heroPillValue}>Tap</Text>
                  <Text style={styles.heroPillLabel}>for full view</Text>
                </View>
              </View>

              {error ? (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorBannerText}>{error}</Text>
                </View>
              ) : null}
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Nothing to show yet</Text>
              <Text style={styles.emptyText}>
                The collection is empty right now. Try reloading the data source.
              </Text>
              <Pressable
                style={({ pressed }) => [
                  styles.retryButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={getProducts}
              >
                <Text style={styles.retryButtonText}>Reload products</Text>
              </Pressable>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => openProductDetails(item.id)}
            >
              <Image source={{ uri: item.thumbnail }} style={styles.cardImage} />

              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.categoryChip}>{titleCase(item.category)}</Text>
                  <Text style={styles.cardRating}>
                    {item.rating ? `★ ${item.rating.toFixed(1)}` : "Featured"}
                  </Text>
                </View>

                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text numberOfLines={2} style={styles.cardDescription}>
                  {item.description}
                </Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
                  <View style={styles.viewBadge}>
                    <Text style={styles.viewBadgeText}>View details</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  glowTop: {
    position: "absolute",
    top: -90,
    right: -30,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: palette.accentSoft,
    opacity: 0.9,
  },
  glowBottom: {
    position: "absolute",
    bottom: 90,
    left: -70,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#E8E2D8",
    opacity: 0.85,
  },
  gridAccent: {
    position: "absolute",
    top: 145,
    right: 18,
    width: 96,
    height: 96,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#D9CDBD",
  },
  loadingCard: {
    margin: 24,
    marginTop: 120,
    padding: 28,
    borderRadius: 32,
    backgroundColor: palette.surface,
    alignItems: "center",
    gap: 16,
    shadowColor: "#8F8370",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 6,
  },
  loadingEyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: palette.textSoft,
  },
  loadingText: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: palette.text,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  heroSection: {
    marginBottom: 24,
  },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 2.2,
    textTransform: "uppercase",
    color: palette.accent,
    marginBottom: 12,
  },
  heroTitle: {
    maxWidth: "88%",
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 46,
    color: palette.text,
    marginBottom: 14,
  },
  heroSubtitle: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 25,
    color: palette.textSoft,
    maxWidth: "92%",
  },
  heroPills: {
    flexDirection: "row",
    gap: 12,
    marginTop: 22,
  },
  heroPill: {
    flex: 1,
    padding: 16,
    borderRadius: 24,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: "#9F917B",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
  },
  heroPillValue: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: palette.text,
    marginBottom: 6,
  },
  heroPillLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: palette.textSoft,
  },
  errorBanner: {
    marginTop: 18,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#F8DED4",
    borderWidth: 1,
    borderColor: "#E9B8A7",
  },
  errorBannerText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: "#873F23",
  },
  card: {
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: palette.surface,
    borderRadius: 30,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: "#8F8370",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 4,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
  cardImage: {
    width: 108,
    height: 128,
    borderRadius: 24,
    backgroundColor: "#E7DED2",
    marginRight: 14,
  },
  cardBody: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryChip: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "#EFE4D7",
    color: palette.textSoft,
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.1,
    maxWidth: "65%",
  },
  cardRating: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: palette.gold,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 28,
    color: palette.text,
    marginBottom: 8,
  },
  cardDescription: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textSoft,
    marginBottom: 14,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardPrice: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: palette.success,
  },
  viewBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: palette.surfaceStrong,
  },
  viewBadgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: "#F6F0E7",
  },
  detailScrollContent: {
    padding: 20,
    paddingBottom: 34,
  },
  detailHero: {
    marginBottom: 18,
  },
  detailImage: {
    width: "100%",
    height: 320,
    borderRadius: 34,
    backgroundColor: "#E2D7C8",
  },
  detailCard: {
    marginTop: -54,
    marginHorizontal: 18,
    padding: 22,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: "#7C715F",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.16,
    shadowRadius: 26,
    elevation: 6,
  },
  detailCategory: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 2,
    color: palette.accent,
    marginBottom: 10,
  },
  detailTitle: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 40,
    color: palette.text,
    marginBottom: 16,
  },
  detailPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detailPrice: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: palette.success,
  },
  ratingPill: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "#F1E7D7",
  },
  ratingText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: "#8B6A31",
  },
  detailPanel: {
    padding: 22,
    borderRadius: 30,
    backgroundColor: "rgba(255, 249, 241, 0.82)",
    borderWidth: 1,
    borderColor: palette.border,
  },
  metaRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 22,
  },
  metaCard: {
    flex: 1,
    padding: 16,
    borderRadius: 22,
    backgroundColor: "#FBF4EA",
    borderWidth: 1,
    borderColor: palette.border,
  },
  metaLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: palette.textSoft,
    marginBottom: 8,
  },
  metaValue: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    color: palette.text,
  },
  sectionLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: palette.accent,
    marginBottom: 10,
  },
  detailDescription: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 28,
    color: palette.text,
  },
  calloutCard: {
    marginTop: 22,
    padding: 18,
    borderRadius: 24,
    backgroundColor: palette.surfaceStrong,
  },
  calloutTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: "#CBB596",
    marginBottom: 8,
  },
  calloutText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: "#F2E8D9",
  },
  detailActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },
  secondaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: "#EDE0D2",
  },
  secondaryButtonText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: palette.text,
  },
  primaryBadge: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: palette.accent,
  },
  primaryBadgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: "#FFF8F1",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  emptyCard: {
    marginTop: 6,
    padding: 24,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: "flex-start",
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: palette.text,
    marginBottom: 10,
  },
  emptyText: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: palette.textSoft,
    marginBottom: 18,
  },
  retryButton: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: palette.surfaceStrong,
  },
  retryButtonText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: "#FFF8F1",
  },
});
