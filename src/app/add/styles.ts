import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {

    backgroundColor: colors.red[900],   
   
  },
  modal: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    backgroundColor: colors.gray[100],
    paddingHorizontal: 18,
    paddingTop: 12,
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 0,
  },
  modalContent: {
    top:95,
    borderBottomColor: colors.gray[100],
    borderBottomWidth: 0.5
  },
  modalHeader:{

  },
  iconRow: {
  flexDirection: "row",
  justifyContent: "space-between", 
  alignItems: "center",
  marginBottom: 60, 
},
  title: {
    color: colors.gray[900],
    fontSize: 20,
    fontWeight: "500",
    paddingRight: 28, 
     borderBottomWidth: 0.5,
    borderBottomColor: colors.gray[400],
    paddingBottom: 15,
   
  },
  author: {
    marginTop: 50,
    color: colors.gray[400],
    fontSize: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.gray[400],
    paddingBottom: 15,
  },

  description: {
     borderBottomWidth: 0.5,
    borderBottomColor: colors.gray[400],
    borderTopEndRadius: 4,
    borderTopColor: colors.gray[900],
    marginTop: 40,
    color: colors.gray[600],
    fontSize: 18,
    lineHeight: 20,
      fontWeight: "300",
      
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
  iconeC: {
  
  }
});

export default styles;
