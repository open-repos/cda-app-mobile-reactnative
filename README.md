<!-- ESPACE TEST COLOR -->
<style>
r { color: Red }
o { color: Orange }
g { color: Green }
</style>

- [Projet Mobile 04-08 Octobre](#projet-mobile-04-08-octobre)
  - [Livrables](#livrables)
    - [UX - UI](#ux---ui)
    - [FrontEnd](#frontend)
  - [Initialisation du Projet](#initialisation-du-projet)
  - [Lancer l'application natif Android](#lancer-lapplication-natif-android)
  - [Formulaire](#formulaire)
  - [Navigation](#navigation)
  - [Gestion de l'authentification](#gestion-de-lauthentification)

# Projet Mobile 04-08 Octobre

[Lien vers la description du projet](https://www.notion.so/Application-mobile-Authentification-s-curis-e-84c414658a1f4ea1bd63b5342d6ae40b)

Application du projet mobile de la semaine 04-08 Octobre a été mis en ligne sur le server privé virtuel ubuntu configuré lors de la semaine de formation de septembre : 
[https://app-mobile.projet-simplon.andriacapai.com/](https://app-mobile.projet-simplon.andriacapai.com/)
⚠️ Penser à mettre la vue adaptative sur le navigateur et choisir le type de mobile voulu pour une meilleure UX.

Un autre projet mobile réalisé avec mon entreprise ERON est disponible à l'adresse : 
[https://app-mobile.projet-entreprise-eron.andriacapai.com/](https://app-mobile.projet-entreprise-eron.andriacapai.com/)
⚠️ Penser à mettre la vue adaptative sur le navigateur et choisir le type de mobile voulu pour une meilleure UX.

## Livrables

### UX - UI

- Wireframe (Excalidraw)
- Maquettes (Figma)

### FrontEnd

Partie **publique**

- Une page de **login**
- Une page de **register**
- Une page d'oublie de **mot de passe**
- Une page de ré-initialisation de **mot de passe**

Partie **privée : 3 pages**

- Pages
  - Page **home** → Liste tous les users actifs de l'applications
  - Page **profile** → Liste toutes vos informations
  - Page **Search** → Page avec un champ de recherche (email) avec les résultats de la recherche

- Un **header** indiquant :
  - Le **nom** de l'utilisateur actuel
  - Un bouton de **déconnexion**
- Une **navigation** disponible sur toutes les pages de la partie privée avec :
  - **Home**
  - **Profile**
  - **Search**

Techno choisie : ReactNative

## Initialisation du Projet

Il faut avoir `node` et `npm` pour utiliser ReactNative.
Avant d'initialiser le projet et bénéficier des avantages de l'outil `Expo`il faut utiliser éxécuter la commande suivante :

```sh
sudo npm install -g expo-cli  
```

Cette commande va installer `Expo` qui est une sorte de Framework de React Native. `Expo` permet de faciliter la phase de développement et fourni un ensemble d'APIs système comme l'accès à la caméra et au système de fichier du téléphone.

Pour initialiser un projet on va réaliser la commande suivante :

```
expo init MobileAppAC
```

On sélectionne ensuite "Blank Project" sous "Managed Workflow".
On va également télécharger l'application `Expo` sur notre téléphone pour tester l'application directement sur mobile.

On pourra ainsi tester notre application sur l'applicatio `Expo` en scanant le QRCode donné après avoir fait `expo start`

## Lancer l'application natif Android

Pour lancer l'application en natif sur Android depuis un téléphone virtuel ou réel il faut d'abord :

- `expo eject`
- `npm run android`

Trois erreurs peuvent être rencontrées :

- <r> Erreur </r> : `> Task :app:compileDebugJavaWithJavac FAILED`   solution : `export JAVA_HOME="/Applications/Android Studio.app/Contents/jre/Contents/Home"`
- <r> Erreur  </r> `Task :unimodules-core:compileDebugKotlin FAILED` or solution: delete Android folder and retype the command `npm run android`
- <r> Erreur </r>  `> SDK location not found. Define location with an ANDROID_SDK_ROOT environment variable or by setting the sdk.dir path in your project's local properties file at '/Users/acapai/Documents/Git/Formation-CDA-Simplon/Projet-06-Mobile-04_08_Oct/MobileAppAC/android/local.properties'.` solution:
  
```
export ANDROID_HOME=/Users/<username>/Library/Android/sdk
export PATH=$ANDROID_HOME/platform-tools:$PATH
export PATH=$ANDROID_HOME/tools:$PATH
```

## Formulaire

<https://www.troispointzero.fr/le-blog/react/>
<https://github.com/ndpniraj/react-native-auth-app-front-end/tree/main/app/components>

Utilisation de Formik et Yup pour la création de formulaire et des schémas de validation propre aux différents champs pour les pages `Login` et `Register`.

## Navigation

Utilisation d'un `Stack.Navigator` avec un `Tab.Navigator` intégré dans ce `Stack.Navigator`

<Details><summary>Voir bout de code ci dessous présentant l'imbrication de la navigation</summary>

```js
// Fichier App.js 
export default function App() {

...

 <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator>
          {loginState.userToken !== null ? (
            <Stack.Screen
              options={{
                headerShown: false,
              }}
              name="HomeTabs"
              component={HomeTabs}
            />
          ) : (
            <>
              <Stack.Screen
                options={{ headerShown: false }}
                name="Login"
                component={Login}
              />
              <Stack.Screen
                options={{ headerShown: true }}
                name="Register"
                component={Register}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
    // </View>
  );
}
```

```js
// Fichier App.js 
export default function App() {

...

 <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator>
          {loginState.userToken !== null ? (
            <Stack.Screen
              options={{
                headerShown: false,
              }}
              name="HomeTabs"
              component={HomeTabs}
            />
          ) : (
            <>
              <Stack.Screen
                options={{ headerShown: false }}
                name="Login"
                component={Login}
              />
              <Stack.Screen
                options={{ headerShown: true }}
                name="Register"
                component={Register}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
    // </View>
  );
}
```

```js
function HomeTabs({ navigation }) {

...

return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: "#FF5733",
        tabBarLabelPosition: "below-icon",
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={({ navigation }) => ({
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={signOut}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={({ navigation }) => ({
          tabBarLabel: "Search",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="search" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={signOut}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Profil"
        component={Profile}
        options={({ navigation }) => ({
          tabBarLabel: "Profil",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={signOut}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
    </Tab.Navigator>
  );
}
```

</Details>

## Gestion de l'authentification

Pour la gestion de l'authentification , j'ai utilisé `useContext` , `useMemo` et `useReducer` , la librairie `AsyncStorage` et `axios` pour la gesiton des call d'API.

Voici ci dessous un exemple de l'utilisation de ces différentes libraires.

<Details><summary> Exemple du reducer (déplier pour voir le code)</summary>

```js
// Fichier App.js 
export default function App() {
  const [userInfo, setUserInfo] = useState(null);

  const initialLoginState = {
    isLoading: false,
    userName: null,
    userToken: null,
    refreshToken: null,
    xsrfToken: null,
    email: null,
  };

const loginReducer = (prevState, action) => {
    switch (action.type) {
      case "RETRIEVE_TOKEN":
        return {
          ...prevState,
          userName: action.username,
          userToken: action.token,
          isLoading: false,
        };
      case "REFRESH_TOKEN":
        return {
          ...prevState,
          xsrfToken: action.xsrfToken,
          userToken: action.token,
          refreshToken: action.refreshToken,
          isLoading: false,
        };
      case "LOGIN":
        return {
          ...prevState,
          xsrfToken: action.xsrfToken,
          userToken: action.token,
          refreshToken: action.refreshToken,
          email: action.email,
          isLoading: false,
        };
      case "LOGOUT":
        return {
          ...prevState,
          userName: null,
          xsrfToken: null,
          userToken: null,
          refreshToken: null,
          email: null,
          isLoading: false,
        };
      case "REGISTER":
        return {
          ...prevState,
          userName: action.username,
          isLoading: false,
        };
    }
  };

const [loginState, dispatch] = useReducer(loginReducer, initialLoginState);

...
}

```

</Details>

<Details><summary> Exemple de la définition du "authContext" et `useMemo` (déplier pour voir le code) </summary>

```js
// Fichier App.js 
export default function App() {

  ...

const authContext = useMemo(
    () => ({
      signIn: async (foundUser) => {
        setUserInfo(foundUser.userInfo);

        let userToken;
        userToken = null;
        let xsrfToken;
        xsrfToken = null;
        let refreshToken;
        refreshToken = null;
        let email;
        email = foundUser.userInfo.email;

        try {
          const response = await client.post("auth/login", {
            ...foundUser.userInfo,
          });
          if (response.status === 200) {
            // console.log(response);
            // console.log(response.data.accessToken);
            await AsyncStorage.setItem("email", email);
            await AsyncStorage.setItem("userToken", response.data.accessToken);
            await AsyncStorage.setItem("xsrfToken", response.data.xsrfToken);
            await AsyncStorage.setItem(
              "refreshToken",
              response.data.refreshToken
            );
            userToken = await AsyncStorage.getItem("userToken");
            xsrfToken = await AsyncStorage.getItem("xsrfToken");
            refreshToken = await AsyncStorage.getItem("refreshToken");
            console.log("userToken", userToken);
            console.log("xsrfToken", xsrfToken);
            console.log("refreshToken", refreshToken);
            // setIsLogin(true);
            // navigation.navigate("HomeTabs");
          }
        } catch (err) {
          console.log(err);
        }

        dispatch({
          type: "LOGIN",
          xsrfToken: xsrfToken,
          token: userToken,
          refreshToken: refreshToken,
          email: email,
        });
      },
      signOut: async () => {
        try {
          await AsyncStorage.multiRemove([
            "userToken",
            "refreshToken",
            "xsrfToken",
          ]);
        } catch (e) {
          console.log(e);
        }
        dispatch({ type: "LOGOUT" });
      },
      signUp: async (userInfo) => {
        let username;
        username = null;
        // console.log(userInfo);
        const res = await client.post("users", {
          ...userInfo.clone,
        });
        console.log("singup réponse", res);
        username = res.data.username;

        dispatch({
          type: "REGISTER",
          username: username,
        });
      },
      // toggleTheme: () => {
      //   setIsDarkTheme((isDarkTheme) => !isDarkTheme);
      // },
    }),
    []
  );
  ```

  </Details>




<Details><summary> Exemple de l'utilisation du "useEffect" qui va servir à éxécuter les requêtes API pour vérifier que l'utilisateur a bien le token et le refresh Token (déplier pour voir le code) </summary>

```js
// Fichier App.js 
export default function App() {

  ...

   useEffect(() => {
    let username;
    username = null;
    let refreshToken;
    refreshToken = null;
    let userToken;
    userToken = null;
    let email;
    email = null;
    setTimeout(async () => {
      try {
        userToken = await AsyncStorage.getItem("userToken");
        console.log("token", userToken);
        const value = await addXsrfToken(userToken);
        console.log("addXsrfToken", value);
        const response = await client.get("auth/me");
        username = response.data.username;
        await AsyncStorage.setItem("userName", username);
        console.log("réponse", response);
        if (response.status === 200) {
          console.log("réponse 200 pour la requete auth/me", response);
          // setIsLogin(true);
          console.log("userToken", userToken);

          dispatch({
            type: "RETRIEVE_TOKEN",
            username: username,
            token: userToken,
          });
          // navigation.navigate("HomeTabs");
        }
      } catch (err) {
        // console.log("ERREUR", err);
        console.log(err.response.data.statusCode);
        if (err.response.data.statusCode === 401) {
          try {
            refreshToken = await AsyncStorage.getItem("refreshToken");
            email = await AsyncStorage.getItem("email");
            console.log("email suite à erreur 401", email);
            const refresh = await client.post("auth/token", {
              email: email,
              refresh_token: refreshToken,
            });
            console.log(refresh);
            await AsyncStorage.setItem(
              "refreshToken",
              refresh.data.refreshToken
            );
            await AsyncStorage.setItem("userToken", refresh.data.accessToken);
            await AsyncStorage.setItem("xsrfToken", refresh.data.xsrfToken);

            dispatch({
              type: "REFRESH_TOKEN",
              xsrfToken: refresh.data.xsrfToken,
              userToken: refresh.data.accessToken,
              refreshToken: refresh.data.refreshToken,
            });
            // handlePress();
          } catch (error) {
            console.log(error);
            dispatch({ type: "LOGOUT" });
          }
        }
      }
    }, 1000);
  }, []);


```

  </Details>