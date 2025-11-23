// screens/ChatScreen.tsx
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import {
  GiftedChat,
  Bubble,
  IMessage,
  InputToolbar,
  Send,
} from 'react-native-gifted-chat';
import { useNavigation } from '@react-navigation/native';
import type { DrawerNavigationProp } from '@react-navigation/drawer';
import type { DrawerParamList } from '../navigation/DrawerNavigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

// GiftedChat tipado como any por causa do placeholder
const GiftedChatAny = GiftedChat as any;

type Nav = DrawerNavigationProp<DrawerParamList, 'Chat'>;

// IP do backend na mesma rede do celular
const API_BASE_URL = 'http://192.168.0.56:3000';

const ChatScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  const [messages, setMessages] = useState<IMessage[]>([
    {
      _id: 1,
      text: 'Não se preocupe! Estou aqui para te ouvir e ajudar da melhor forma possível!',
      createdAt: new Date(),
      user: {
        _id: 2,
        name: 'BTV',
      },
    },
    {
      _id: 2,
      text: 'Olá BTV, hoje não me sinto muito bem...',
      createdAt: new Date(),
      user: {
        _id: 1,
        name: 'Você',
      },
    },
  ]);

  const [loading, setLoading] = useState(false);

  const callGemini = async (userText: string): Promise<string | null> => {
    try {
      setLoading(true);
      console.log('Enviando para backend:', userText);

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userText }),
      });

      console.log('Status HTTP:', response.status);

      if (!response.ok) {
        const text = await response.text();
        console.log('Resposta de erro do servidor:', text);
        return null;
      }

      const data = (await response.json()) as { reply?: string; error?: string };
      console.log('Resposta JSON:', data);
      return data.reply ?? null;
    } catch (error) {
      console.log('Erro ao chamar backend:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    // adiciona a mensagem do usuário localmente
    setMessages(previous => GiftedChat.append(previous, newMessages));

    const userMessage = newMessages[0];
    const userText = userMessage?.text?.trim();
    if (!userText) return;

    const reply = await callGemini(userText);

    if (!reply) {
      Alert.alert(
        'Ops',
        'Não foi possível obter resposta agora. Tente novamente mais tarde.',
      );
      return;
    }

    const botMessage: IMessage = {
      _id: Date.now(),
      text: reply,
      createdAt: new Date(),
      user: {
        _id: 2,
        name: 'BTV',
      },
    };

    setMessages(previous => GiftedChat.append(previous, [botMessage]));
  }, []);

  // Bolhas no estilo do Figma: lilás para usuário, azul para BTV
  const renderBubble = (props: any) => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: { backgroundColor: '#E5C5FF' }, // usuário (lilás)
        left: { backgroundColor: '#9DEBFF' },  // BTV (azul claro)
      }}
      textStyle={{
        right: { color: '#5B2A86' },
        left: { color: '#3B2A59' },
      }}
    />
  );

  // Barra de escrita tipo pill lilás, um pouco mais alta do rodapé
  const renderInputToolbar = (props: any) => (
    <InputToolbar
      {...props}
      containerStyle={{
        borderTopWidth: 0,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginBottom: 6, // sobe a barra em relação ao fundo
      }}
      primaryStyle={{ alignItems: 'center' }}
    />
  );

  // Botão de enviar redondo, roxo, com ícone de play
  const renderSend = (props: any) => (
    <Send {...props}>
      <View style={styles.sendButton}>
        <MaterialIcons name="play-arrow" size={20} color="#FFFFFF" />
      </View>
    </Send>
  );

  // Mantém o "BTV está escrevendo..."
  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footerLoading}>
        <ActivityIndicator size="small" color="#9448FF" />
        <Text style={styles.footerText}>BTV está escrevendo...</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Header roxo com seta e avatar do BTV à direita */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="chevron-left" size={30} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Chat</Text>

        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>B</Text>
        </View>
      </View>

      {/* Área branca do chat */}
      <View style={styles.chatArea}>
        <GiftedChatAny
          messages={messages}
          onSend={(msgs: IMessage[]) => onSend(msgs)}
          user={{ _id: 1, name: 'Você' }}
          renderBubble={renderBubble}
          renderInputToolbar={renderInputToolbar}
          renderSend={renderSend}
          renderFooter={renderFooter}
          placeholder="Como está se sentindo?"
          alwaysShowSend
          messagesContainerStyle={{ backgroundColor: '#FFFFFF' }}
          textInputStyle={{
            backgroundColor: '#F3D9FF', // lilás claro da caixa de texto
            borderRadius: 24,
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 8,
            color: '#3B2A59',
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#9448FF', // topo roxo
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#9448FF',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F4F0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    color: '#9448FF',
    fontSize: 16,
    fontWeight: '600',
  },
  chatArea: {
    flex: 1,
    backgroundColor: '#FFFFFF', // fundo branco das mensagens
  },
  sendButton: {
    marginRight: 6,
    marginBottom: 4,
    backgroundColor: '#9448FF',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  footerText: {
    color: '#9448FF',
    marginLeft: 8,
    fontSize: 12,
  },
});

export default ChatScreen;
