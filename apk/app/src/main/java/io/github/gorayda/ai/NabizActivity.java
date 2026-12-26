package io.github.gorayda.ai;
import android.app.Activity;
import android.content.*;
import android.net.*;
import android.net.wifi.*;
import android.os.*;
import android.telephony.TelephonyManager;
import android.widget.*;
public class NabizActivity extends Activity {
  TextView y; final Handler h=new Handler(Looper.getMainLooper());
  final Runnable yenile=new Runnable(){public void run(){y.setText(rapor());h.postDelayed(this,2000);}};
  void dugme(LinearLayout k,String ad,Runnable r){Button b=new Button(this);b.setText(ad);b.setOnClickListener(v->r.run());k.addView(b);}
  protected void onCreate(Bundle s){
    super.onCreate(s);
    LinearLayout k=new LinearLayout(this);k.setOrientation(LinearLayout.VERTICAL);k.setPadding(32,64,32,32);k.setBackgroundColor(0xFF000814);
    dugme(k,"Arka plan ölçümünü başlat",()->{Intent i=new Intent(this,NabizService.class);if(Build.VERSION.SDK_INT>=26)startForegroundService(i);else startService(i);});
    dugme(k,"Durdur",()->stopService(new Intent(this,NabizService.class)));
    dugme(k,"Raporu kopyala",()->((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("nabiz",y.getText())));
    y=new TextView(this);y.setTextColor(0xFF8AD8FF);y.setTextSize(15);y.setTypeface(android.graphics.Typeface.MONOSPACE);k.addView(y);
    ScrollView sv=new ScrollView(this);sv.setBackgroundColor(0xFF000814);sv.addView(k);setContentView(sv);
    if(Build.VERSION.SDK_INT>=33)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1);
  }
  protected void onResume(){super.onResume();h.post(yenile);}
  protected void onPause(){super.onPause();h.removeCallbacks(yenile);}
  String rapor(){
    StringBuilder b=new StringBuilder("\nNABIZ: "+(NabizService.calisiyor?NabizService.durum:"kapalı")+"\n\nAĞ MERCEĞİ\n");
    try{
      ConnectivityManager cm=getSystemService(ConnectivityManager.class);Network n=cm.getActiveNetwork();
      NetworkCapabilities c=n==null?null:cm.getNetworkCapabilities(n);LinkProperties l=n==null?null:cm.getLinkProperties(n);
      if(c==null)b.append("Bağlantı yok\n");else{
        b.append("Tür: ").append(c.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)?"Wi-Fi ":"").append(c.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)?"Mobil ":"").append("\nVPN: ").append(c.hasTransport(NetworkCapabilities.TRANSPORT_VPN)?"açık":"kapalı")
         .append("\nİnternet doğrulandı: ").append(c.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)?"evet":"hayır")
         .append("\nTahmini indirme/yükleme: ").append(c.getLinkDownstreamBandwidthKbps()/1000).append(" / ").append(c.getLinkUpstreamBandwidthKbps()/1000).append(" Mbps\n");
      }
      if(l!=null){b.append("Arayüz: ").append(l.getInterfaceName()).append("\nIP: ").append(l.getLinkAddresses()).append("\nDNS: ").append(l.getDnsServers()).append("\n");
        for(RouteInfo r:l.getRoutes())if(r.isDefaultRoute()&&r.getGateway()!=null)b.append("Ağ geçidi: ").append(r.getGateway().getHostAddress()).append("\n");}
      WifiInfo w=((WifiManager)getApplicationContext().getSystemService(WIFI_SERVICE)).getConnectionInfo();
      if(w!=null&&w.getRssi()>-127)b.append("Wi-Fi sinyali: ").append(w.getRssi()).append(" dBm\nWi-Fi hızı: ").append(w.getLinkSpeed()).append(" Mbps\nFrekans: ").append(w.getFrequency()).append(" MHz\n");
      TelephonyManager tm=(TelephonyManager)getSystemService(TELEPHONY_SERVICE);
      if(Build.VERSION.SDK_INT>=28&&tm.getSignalStrength()!=null)b.append("Mobil sinyal: ").append(tm.getSignalStrength().getLevel()).append(" / 4\n");
      b.append("Açılıştan beri alınan: ").append(TrafficStats.getTotalRxBytes()/1048576).append(" MB\n");
    }catch(Exception e){b.append("Okunamadı: ").append(e.getClass().getSimpleName()).append("\n");}
    synchronized(NabizService.class){b.append("\nGÜNLÜK\n").append(NabizService.gunluk);}
    return b.toString();
  }
}
