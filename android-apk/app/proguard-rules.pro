# Keep Android entry points and WebView JavaScriptInterface bridge
-keep public class id.edutest.cbtdummy.MainActivity { *; }
-keep public class id.edutest.cbtdummy.KioskDeviceAdminReceiver { *; }
-keepattributes JavascriptInterface
-keepattributes *Annotation*
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep public class id.edutest.cbtdummy.MainActivity$EduTestJsBridge {
    *;
}
