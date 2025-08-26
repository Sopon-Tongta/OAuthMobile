# Getting Started

### Web Register OAuth for Test ===
```sh
https://auth0.com

# Email Login Test

jakker@gmail.com

Jak@123456

# Set AllowCallBackURL Auth0.com เพื่อให้ CallBack มาที่ App ได้
com.oauthapp:/oauthredirect
```

### Install Depandency
```sh
npm install react-native-app-auth
```

### Run Android

```sh
# Using npm
npm run android
```

### Config build.gradle
```sh
# เพิ่ม manifestPlaceholders ดังนี้ ใน android/app/build.gradle
manifestPlaceholders = [
    appAuthRedirectScheme: "com.oauthapp"
]
```

### Config AndroidManifest.xml
```sh
#  เพิ่ม Filter สำหรับ OAuth redirect ที่ android/app/src/main/AndroidManifest.xml
<intent-filter android:label="oauth">
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="${appAuthRedirectScheme}" android:host="oauthredirect" />
</intent-filter>
```

#### Clean 
```sh
gradlew.bat clean
```