import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
  },
  modalContent: {
    top:95,
    borderBottomColor: colors.gray[100],
    borderBottomWidth: 0.5
  },
  modalHeader: {
    marginBottom: 12,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  }
  ,
  title: {
    color: colors.gray[900],
    fontSize: 18,
    fontWeight: '600',
  },
  form: {
    marginTop: 12,
    paddingHorizontal: 2,
  },
  input: {
    marginBottom: 12,
  },
  roleRow: {
    flexDirection: 'row',
    marginTop: 18,
    gap: 12,
    alignItems: 'center'
  }
  ,
  label: {
    color: colors.gray[100],
    fontSize: 12,
    marginTop: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[800],
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.gray[950] ?? colors.gray[900],
    height: 46,
    gap: 8,
    marginBottom: 12,
  },
  textInput: {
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
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  primaryBtnText: {
    color: colors.gray[100],
    fontSize: 14,
    fontWeight: '800',
  }
});

export default styles;
