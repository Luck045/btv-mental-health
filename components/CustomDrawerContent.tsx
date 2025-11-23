// components/CustomDrawerContent.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { MaterialIcons, Feather } from '@expo/vector-icons';

const PURPLE = '#8E2BFF';
const LIGHT_PURPLE = '#E8D8FF';

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const { navigation } = props;

  const MenuButton = ({
    icon,
    label,
    onPress,
  }: {
    icon: React.ReactNode;
    label: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity style={styles.menuButton} onPress={onPress}>
      <View style={styles.menuIcon}>{icon}</View>
      <Text style={styles.menuLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.root}>
      {/* Header roxo com seta de voltar e título centralizado */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.closeDrawer()}
        >
          <MaterialIcons name="chevron-left" size={30} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Menu</Text>

        {/* Espaço para centralizar visualmente o título */}
        <View style={styles.rightSpacer} />
      </View>

      {/* Conteúdo rolável, centralizado em relação à aba */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.container}
      >
        <MenuButton
          icon={
            <MaterialIcons name="person-outline" size={20} color={PURPLE} />
          }
          label="Usuário"
          onPress={() => {}}
        />
        <MenuButton
          icon={<Feather name="sliders" size={20} color={PURPLE} />}
          label="Preferências"
          onPress={() => {}}
        />
        <MenuButton
          icon={
            <MaterialIcons name="settings" size={20} color={PURPLE} />
          }
          label="Configurações"
          onPress={() => {}}
        />
        <MenuButton
          icon={<Feather name="share-2" size={20} color={PURPLE} />}
          label="Compartilhar"
          onPress={() => {}}
        />
        <MenuButton
          icon={<Feather name="info" size={20} color={PURPLE} />}
          label="Sobre"
          onPress={() => {}}
        />
      </DrawerContentScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: PURPLE,
  },
  header: {
    paddingTop: 36,      // antes 12  -> desce a faixa roxa com o título + seta
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: PURPLE,
  },
  backButton: {
    paddingVertical: 4,
    paddingRight: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
  rightSpacer: {
    width: 30, // aprox. largura do ícone
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT_PURPLE,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  menuIcon: {
    marginRight: 12,
  },
  menuLabel: {
    color: '#3B2A59',
    fontSize: 15,
  },
});

export default CustomDrawerContent;
