import Constants from "expo-constants";

export const ENV = {
  firebaseApiKey: Constants.expoConfig?.extra?.firebaseApiKey ?? "",
  firebaseAuthDomain: Constants.expoConfig?.extra?.firebaseAuthDomain ?? "",
  firebaseProjectId: Constants.expoConfig?.extra?.firebaseProjectId ?? "",
  firebaseStorageBucket: Constants.expoConfig?.extra?.firebaseStorageBucket ?? "",
  firebaseMessagingSenderId: Constants.expoConfig?.extra?.firebaseMessagingSenderId ?? "",
  firebaseAppId: Constants.expoConfig?.extra?.firebaseAppId ?? "",
  firebaseMeasurementId: Constants.expoConfig?.extra?.firebaseMeasurementId ?? "",
  googleAiKey: Constants.expoConfig?.extra?.googleAiKey ?? "",
  xaiApiKey: Constants.expoConfig?.extra?.xaiApiKey ?? "",
};
