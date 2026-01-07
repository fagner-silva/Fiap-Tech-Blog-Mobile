import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: colors.gray[1000 ],
  paddingHorizontal: 20,
  justifyContent: "center", 
},
content: {
  width: "100%",
  alignItems: "center", 
},
logo: {
  width: 140,       
  height: 140,      
  marginBottom: 24,
  borderRadius: 24, 
},

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  backBtn: {
    padding: 6,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  schoolName: {
    color: colors.gray[100],
    fontSize: 16,
    fontWeight: "700",
  },
  schoolTagline: {
    color: colors.gray[400],
    fontSize: 12,
    marginTop: 2,
  },

form: {
  width: "100%",  
  gap: 10,
},
  title: {
  color: colors.gray[100],
  fontSize: 26,
  fontWeight: "800",
  marginBottom: 10,
  textAlign: "center",
},
  label: {
    color: colors.gray[300],
    fontSize: 12,
    marginTop: 6,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.gray[800],
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.gray[950] ?? colors.gray[900],
    height: 46,
    gap: 8,
  },
  input: {
    flex: 1,
    color: colors.gray[100],
    fontSize: 14,
  },
  eyeBtn: {
    paddingLeft: 8,
    paddingVertical: 6,
  },

  primaryBtn: {
    height: 46,
    borderRadius: 12,
    backgroundColor: colors.red[900],
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  primaryBtnText: {
    color: colors.gray[100],
    fontSize: 14,
    fontWeight: "800",
  },

  secondaryBtn: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray[600],
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  secondaryBtnText: {
    color: colors.gray[200],
    fontSize: 14,
    fontWeight: "700",
  },
});

export default styles;
