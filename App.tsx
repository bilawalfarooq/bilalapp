/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, ActivityIndicator, SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';

const WEBVIEW_URL = 'https://cms.bilalhijamaclinic.com/patient_portal/patient_login.php';
const CLINIC_DOMAIN = 'https://cms.bilalhijamaclinic.com';

function App() {
  const [loading, setLoading] = useState(true);
  const [showAppBar, setShowAppBar] = useState(true);

  // Hide app bar if not on login page
  const handleNavigationStateChange = (navState: any) => {
    if (navState.url === WEBVIEW_URL) {
      setShowAppBar(true);
    } else if (navState.url.startsWith(CLINIC_DOMAIN)) {
      setShowAppBar(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {showAppBar && (
        <View style={styles.appBar}>
          <StatusBar barStyle="dark-content" />
          <View style={styles.appBarContent}>
            <View style={styles.appBarTitleContainer}>
              <AppBarTitle />
            </View>
          </View>
        </View>
      )}
      <View style={styles.webViewContainer}>
        <WebView
          scalesPageToFit={false}
          injectedJavaScript={`
            (function() {
              var metas = document.getElementsByTagName('meta');
              for (var i = 0; i < metas.length; i++) {
                if (metas[i].name === 'viewport') {
                  metas[i].setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
                  return;
                }
              }
              var meta = document.createElement('meta');
              meta.setAttribute('name', 'viewport');
              meta.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
              document.head.appendChild(meta);
            })();
          `}
          source={{ uri: WEBVIEW_URL }}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          startInLoadingState={true}
          renderLoading={() => <ActivityIndicator style={styles.loading} size="large" color="#00796B" />}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          onShouldStartLoadWithRequest={event => {
            // Only allow navigation within the clinic domain
            return event.url.startsWith(CLINIC_DOMAIN);
          }}
          onNavigationStateChange={handleNavigationStateChange}
        />
        {loading && (
          <View style={styles.loadingSpinnerContainer} pointerEvents="none">
            <ActivityIndicator size="small" color="#00796B" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function AppBarTitle() {
  return (
    <View>
      <Text style={styles.appBarTitle}>Bilal Hijama Clinic</Text>
    </View>
  );
}

import { Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  appBar: {
    height: 56,
    backgroundColor: '#00796B',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  appBarContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  webViewContainer: {
    flex: 1,
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -25,
    marginTop: -25,
    zIndex: 10,
  },
  loadingSpinnerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    alignItems: 'center',
    zIndex: 10,
  },
});

export default App;
