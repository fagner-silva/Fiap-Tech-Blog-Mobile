import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "88%",
    alignSelf: "center",
    backgroundColor: colors.gray[100],   
    borderRadius: 5,                    
    padding: 14,
    marginTop: 40,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  title: {
    color: colors.gray[900],
    fontSize: 18,
    fontWeight: "700",
    paddingRight: 28, 
   
  },
  author: {
    marginTop: 10,
    color: colors.gray[400],
    fontSize: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.gray[400],
    paddingBottom: 15,
  },

  description: {
    borderTopEndRadius: 4,
    borderTopColor: colors.gray[900],
    marginTop: 10,
    color: colors.gray[600],
    fontSize: 14,
    lineHeight: 20,
  },

  cta: {
    marginTop: 12,
    backgroundColor: "#E91E63",
    borderRadius: 10,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  ctaText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
