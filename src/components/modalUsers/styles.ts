import { colors } from '@/styles/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  modal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    backgroundColor: colors.gray[100],
    paddingHorizontal: 18,
    paddingTop: 36,
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray[900],
    marginLeft: 6,
  },
  filterRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.gray[300],
  },
  filterBtnActive: {
    backgroundColor: colors.red[900],
  },
  filterText: {
    color: colors.gray[600],
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  userName: {
    color: colors.gray[900],
    fontSize: 16,
    fontWeight: '600',
  },
  userEmail: {
    color: colors.gray[600],
    fontSize: 13,
  },
  userProfile: {
    color: colors.gray[500],
    fontSize: 12,
    marginLeft: 8,
    textTransform: 'capitalize',
  },
  empty: {
    color: colors.gray[600],
    textAlign: 'center',
    marginTop: 20,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default styles;
