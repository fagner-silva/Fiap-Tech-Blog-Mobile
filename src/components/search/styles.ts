import { StyleSheet } from 'react-native';
import { colors } from '@/styles/colors';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    width: '88%',

    backgroundColor: colors.gray[100],
    borderColor: colors.gray[300],
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },


  placeholder: { color: colors.gray[400] },
  iconColor: { color: colors.gray[400] },

  icon: {
    marginRight: 8,
  },

  input: {
    flex: 1,             
    fontSize: 16,
    color: colors.gray[900],
    paddingVertical: 0,   
  },
});
