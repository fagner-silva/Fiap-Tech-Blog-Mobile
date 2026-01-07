import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "78%",
    backgroundColor: colors.gray[900],
    paddingHorizontal: 18,
    paddingTop: 12,
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 16,
  },

  /** Perfil */
  profile: {
    paddingTop: 6,
    paddingBottom: 10,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.gray[100],
  },
  handle: {
    fontSize: 14,
    color: colors.gray[400],
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  metricValue: {
    color: colors.gray[100],
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
  },
  metricLabel: {
    color: colors.gray[500],
    fontSize: 12,
  },
  divider: {
    height: 2,
    backgroundColor: colors.gray[800],
    borderRadius: 2,
    marginTop: 14,
  },

  /** Lista */
  list: {
    marginTop: 8,
    gap: 8,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 10,
  },
  itemIconColor: { color: colors.gray[300] },
  itemLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: colors.gray[200],
    fontWeight: "600",
  },

  /** Botão flutuante de fechar */
  fabClose: {
    position: "absolute",
    left: 18,
    bottom: 18,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#E91E63",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
});
