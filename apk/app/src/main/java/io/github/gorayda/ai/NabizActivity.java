package io.github.gorayda.ai;
import android.app.Activity;
import android.content.*;
import android.content.pm.*;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.URL;
import java.net.URLConnection;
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
    dugme(k,"Çıkış noktasını sor",()->sor());
    y=new TextView(this);y.setTextColor(0xFF8AD8FF);y.setTextSize(15);y.setTypeface(android.graphics.Typeface.MONOSPACE);k.addView(y);
    ScrollView sv=new ScrollView(this);sv.setBackgroundColor(0xFF000814);sv.addView(k);setContentView(sv);
    if(Build.VERSION.SDK_INT>=33)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1);
  }
  protected void onResume(){super.onResume();h.post(yenile);}
  protected void onPause(){super.onPause();h.removeCallbacks(yenile);}
  volatile String cikis="";
  void sor(){cikis="Soruluyor...\n";new Thread(()->{StringBuilder r=new StringBuilder();
    try{URLConnection c=new URL("https://www.cloudflare.com/cdn-cgi/trace").openConnection();c.setConnectTimeout(8000);c.setReadTimeout(8000);
      BufferedReader in=new BufferedReader(new InputStreamReader(c.getInputStream()));String s;
      while((s=in.readLine())!=null){if(s.startsWith("ip="))r.append("Dış IP: ").append(s.substring(3)).append("\n");if(s.startsWith("loc="))r.append("Ülke: ").append(s.substring(4)).append("\n");if(s.startsWith("colo="))r.append("Cloudflare noktası: ").append(s.substring(5)).append("\n");}
      in.close();}catch(Exception e){r.append("Alınamadı\n");}cikis=r.toString();}).start();}
  void ek(StringBuilder b){
    ConnectivityManager cm=getSystemService(ConnectivityManager.class);Network akt=cm.getActiveNetwork();LinkProperties l=akt==null?null:cm.getLinkProperties(akt);
    b.append("\nVPN İPUÇLARI\n");
    if(l!=null){String n=String.valueOf(l.getInterfaceName());
      b.append("Arayüz türü: ").append(n.startsWith("wg")?"WireGuard olabilir":n.startsWith("tun")?"TUN (çoğu VPN)":"VPN arayüzü görünmüyor").append("\n");
      if(Build.VERSION.SDK_INT>=29)b.append("MTU: ").append(l.getMtu()).append("\n");
      if(l.getLinkAddresses().toString().contains("26.26.26."))b.append("Adres: v2ray/Xray tabanlıya benziyor (tahmin)\n");}
    b.append("Kurulu VPN uygulamaları:\n");PackageManager p=getPackageManager();
    for(ResolveInfo r:p.queryIntentServices(new Intent("android.net.VpnService"),0))b.append("  ").append(r.serviceInfo.applicationInfo.loadLabel(p)).append("\n");
    if(cikis.length()>0)b.append("\nÇIKIŞ NOKTASI\n").append(cikis);
    b.append("\nWI-FI AYRINTI\n");
    for(Network n:cm.getAllNetworks()){NetworkCapabilities c=cm.getNetworkCapabilities(n);
      if(c==null||!c.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)||c.hasTransport(NetworkCapabilities.TRANSPORT_VPN))continue;
      LinkProperties w=cm.getLinkProperties(n);if(w==null)continue;
      b.append("Yerel IP: ").append(w.getLinkAddresses()).append("\nYerel DNS: ").append(w.getDnsServers()).append("\n");
      for(RouteInfo r:w.getRoutes())if(r.isDefaultRoute()&&r.getGateway()!=null)b.append("Modem: ").append(r.getGateway().getHostAddress()).append("\n");}
    WifiInfo i=((WifiManager)getApplicationContext().getSystemService(WIFI_SERVICE)).getConnectionInfo();int f=i.getFrequency();
    if(f>0)b.append("Bant: ").append(f<3000?"2.4 GHz":f<5950?"5 GHz":"6 GHz").append("\nKanal: ").append(f==2484?14:f<2484?(f-2407)/5:f<5950?(f-5000)/5:(f-5950)/5).append("\n");
    if(Build.VERSION.SDK_INT>=29)b.append("Alma/gönderme hızı: ").append(i.getRxLinkSpeedMbps()).append(" / ").append(i.getTxLinkSpeedMbps()).append(" Mbps\n");
    if(Build.VERSION.SDK_INT>=30){int s=i.getWifiStandard();b.append("Sürüm: ").append(s==4?"Wi-Fi 4":s==5?"Wi-Fi 5":s==6?"Wi-Fi 6":"diğer").append("\n");}
  }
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
    try{ek(b);}catch(Exception e){b.append("Ek bilgi okunamadı");}
    synchronized(NabizService.class){b.append("\nGÜNLÜK\n").append(NabizService.gunluk);}
    return b.toString();
  }
}
