// screens/DashboardScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import type { DrawerParamList } from '../navigation/DrawerNavigation';
import { SafeAreaView } from 'react-native-safe-area-context';

type Nav = DrawerNavigationProp<DrawerParamList, 'Dashboard'>;

const PURPLE = '#8E2BFF';
const LIGHT_PURPLE = '#E8D8FF';

const messagesPool = [
  'Não se sobrecarregue hoje.',
  'Uma coisa de cada vez.',
  'Respire fundo, você não está sozinho.',
  'Você está indo melhor do que imagina.',
  'Valorize até os pequenos avanços.',
  'Reserve alguns minutos só para você.',
];

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  // Dia da semana real (pt-BR) + mensagem aleatória
  const { weekdayLabel, dailyMessage } = useMemo(() => {
    const now = new Date();
    const weekday = now.toLocaleDateString('pt-BR', {
      weekday: 'long',
    });
    const pretty =
      weekday.charAt(0).toUpperCase() + weekday.slice(1); // "sábado" -> "Sábado"

    const random =
      messagesPool[Math.floor(Math.random() * messagesPool.length)];

    return { weekdayLabel: pretty, dailyMessage: random };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Header roxo com sino à esquerda e menu à direita */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Text style={styles.headerIcon}>🔔</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Dashboard</Text>

        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={styles.headerMenu}>≡</Text>
        </TouchableOpacity>
      </View>

      {/* Cartão branco central com toda a hierarquia em coluna */}
      <View style={styles.cardContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Diário (card cheio + barra interna roxa para "7 entradas") */}
          <View style={styles.fullCard}>
            <Text style={styles.cardTitle}>Diário</Text>
            <View style={styles.diaryRow}>
              <View style={styles.diaryInner}>
                <Text style={styles.diaryInnerText}>7 entradas</Text>
              </View>
            </View>
          </View>

          {/* Agenda */}
          <View style={styles.fullCard}>
            <Text style={styles.cardTitle}>Agenda</Text>
            <Text style={styles.cardSubtitle}>Atividades da semana</Text>
          </View>

          {/* Atividades */}
          <View style={styles.fullCard}>
            <Text style={styles.cardTitle}>Atividades</Text>
            <Text style={styles.cardSubtitle}>Planeje seu dia com calma</Text>
          </View>

          {/* Situação de crise */}
          <TouchableOpacity
            style={styles.crisisButton}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Chat')}
          >
            <Text style={styles.crisisText}>Situação de crise</Text>
          </TouchableOpacity>

          {/* Espaço entre crise e bloco de dia/grafico */}
          <View style={{ height: 8 }} />

          {/* Dia da semana + mensagem */}
          <View style={styles.banner}>
            <Text style={styles.bannerDay}>{weekdayLabel}:</Text>
            <Text style={styles.bannerText}>{dailyMessage}</Text>
          </View>

          {/* Gráficos lado a lado */}
          <View style={styles.chartsRow}>
            <View style={[styles.chartCard, styles.cardWithMarginRight]}>
              <Text style={styles.cardTitle}>Suas emoções</Text>
              <View style={styles.fakeBarChart} />
            </View>
            <View style={styles.chartCard}>
              <Text style={styles.cardTitle}>Tempo de uso</Text>
              <View style={styles.fakePieChart} />
            </View>
          </View>

          {/* Pequeno espaço antes do fim do cartão */}
          <View style={{ height: 12 }} />
        </ScrollView>
      </View>

      {/* Área roxa inferior com o botão de chat ocupando quase toda a largura */}
      <View style={styles.bottomArea}>
        <TouchableOpacity
          style={styles.chatPill}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text style={styles.chatHint}>Como está se sentindo?</Text>
          <View style={styles.chatIconCircle}>
            <Text style={styles.chatIconText}>▶</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PURPLE,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 4,     // mantém mais fino no topo
    paddingBottom: 4,  // antes 8 -> aproxima mais da parte branca
    justifyContent: 'space-between',
  },
  headerIcon: {
    color: '#FFFFFF',
    fontSize: 22,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',   // mesmo peso das Notificações
  },
  headerMenu: {
    color: '#FFFFFF',
    fontSize: 30,      // antes 24 -> “três riscos” maiores
    marginTop: 2,      // leve ajuste para alinhar verticalmente
  },
  cardContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 6,     // antes 8
  },
  scrollContent: {
    paddingBottom: 8,
  },

  // Cards em coluna
  fullCard: {
    backgroundColor: LIGHT_PURPLE,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  cardTitle: {
    color: PURPLE,
    fontSize: 16,
    marginBottom: 6,
  },
  cardSubtitle: {
    color: '#6E6E6E',
    fontSize: 13,
  },

  // Barra interna roxa do "7 entradas"
  diaryRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  diaryInner: {
    marginTop: 4,
    backgroundColor: PURPLE,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  diaryInnerText: {
    color: '#FFFFFF',
    fontSize: 12,
  },

  // Botão de crise
  crisisButton: {
    backgroundColor: '#FF4B6A',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 22,
    alignSelf: 'flex-start',
    marginBottom: 48,
  },
  crisisText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  // Dia + mensagem
  banner: {
    backgroundColor: LIGHT_PURPLE,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerDay: {
    color: PURPLE,
    fontSize: 14,
    fontWeight: '600',
  },
  bannerText: {
    color: '#3B2A59',
    fontSize: 13,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 8,
  },

  // Gráficos
  chartsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  chartCard: {
    flex: 1,
    backgroundColor: LIGHT_PURPLE,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  cardWithMarginRight: {
    marginRight: 8,
  },
  fakeBarChart: {
    marginTop: 10,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#F2E6FF',
  },
  fakePieChart: {
    marginTop: 10,
    height: 72,
    width: 72,
    borderRadius: 36,
    backgroundColor: '#F2E6FF',
    alignSelf: 'center',
  },

  // Área roxa inferior + pill ocupando quase toda a largura
  bottomArea: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
    backgroundColor: PURPLE,
    alignItems: 'center',
  },
  chatPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F0FF',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: '100%',          // ocupa quase toda a horizontal
  },
  chatHint: {
    color: '#7A7A7A',
    marginRight: 12,
    fontSize: 13,
    flex: 1,
  },
  chatIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatIconText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
});

export default DashboardScreen;
