import { Button, Text, View } from 'react-native';
import { authorize, revoke } from 'react-native-app-auth';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { jwtDecode } from 'jwt-decode';

const Stack = createNativeStackNavigator();

const authConfig = {
  issuer: 'https://dev-n4nx86tbiugpbdmo.us.auth0.com',
  clientId: 'CoIBZa9hlLD8cQ0URQg25EPzqsrNV2Ry',
  redirectUrl: 'com.oauthapp:/oauthredirect', // ต้องไปใส่ใน Allowed Callback URLs ด้วย
  scopes: ['openid', 'profile', 'email'],
};

function LoginScreen({ navigation }: any) {
  const handleLogin = async () => {
    try {
      const authState = await authorize(authConfig);
      console.log('Auth Response:', authState);
      navigation.navigate('TokenScreen', {
        idToken: authState.idToken,
        accessToken: authState.accessToken,
        refreshToken: authState.refreshToken,
      });
    } catch (error) {
      console.log('Login error', error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Login with Auth0" onPress={handleLogin} />
    </View>
  );
}

function TokenScreen({ route, navigation }: any) {
  const { idToken, accessToken, refreshToken } = route.params;
  const decoded: any = jwtDecode(idToken);
  const userEmail = decoded.email;
  const nickName = decoded.nickname;

  console.log('accessToken', accessToken);

  const handleLogout = async () => {
    try {
      if (refreshToken) {
        await revoke(authConfig, {
          tokenToRevoke: refreshToken,
          sendClientId: true,
        });
      }
      navigation.reset({
        index: 0,
        routes: [{ name: 'LoginScreen' }],
      });
    } catch (error) {
      console.log('Logout error', error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        User Info from ID Token:
      </Text>
      <Text>Name: {nickName}</Text>
      <Text>Email: {userEmail}</Text>
      <View style={{ marginTop: 30 }}>
        <Button title="Logout" onPress={handleLogout} />
      </View>
    </View>
  );
}

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginScreen">
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          name="TokenScreen"
          component={TokenScreen}
          options={{ title: 'Token' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
