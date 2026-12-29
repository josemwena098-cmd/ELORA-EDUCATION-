package com.josvexa.eloraeducation;
import android.app.Activity;
import android.content.Intent;
import android.os.*;
import android.webkit.*;
import com.google.firebase.messaging.FirebaseMessaging;

public class MainActivity extends Activity {
  static final String SITE = "https://BADILISHA.vercel.app";
  private WebView web;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setFitsSystemWindows(true);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (!r.isForMainFrame() || r.getUrl().toString().startsWith(SITE)) return false;
        startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
        return true;
      }
    });
    web.getSettings().setSupportMultipleWindows(false);
    setContentView(web);
    web.loadUrl(SITE);
    if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1);
    FirebaseMessaging.getInstance().subscribeToTopic("papers");
  }
  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
}
