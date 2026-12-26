package io.github.gorayda.ai;
import android.app.*;
import android.content.*;
import android.os.*;
import java.net.*;
import java.text.SimpleDateFormat;
import java.util.*;
public class NabizService extends Service {
  static volatile boolean calisiyor; static volatile String durum="-"; static int say,ok,kop; static final StringBuilder gunluk=new StringBuilder();
  Thread t; PowerManager.WakeLock kilit;
  public IBinder onBind(Intent i){return null;}
  Notification bildirim(String kanal,String yazi,boolean surekli){
    NotificationManager n=getSystemService(NotificationManager.class);
    Notification.Builder b;
    if(Build.VERSION.SDK_INT>=26){n.createNotificationChannel(new NotificationChannel(kanal,kanal,surekli?NotificationManager.IMPORTANCE_LOW:NotificationManager.IMPORTANCE_HIGH));b=new Notification.Builder(this,kanal);}else b=new Notification.Builder(this);
    b.setSmallIcon(android.R.drawable.stat_notify_sync).setContentTitle("Gorayda Nabız").setContentText(yazi).setOnlyAlertOnce(surekli).setOngoing(surekli)
     .setContentIntent(PendingIntent.getActivity(this,0,new Intent(this,NabizActivity.class),PendingIntent.FLAG_IMMUTABLE));
    if(surekli)b.addAction(0,"Durdur",PendingIntent.getService(this,1,new Intent(this,NabizService.class).setAction("DUR"),PendingIntent.FLAG_IMMUTABLE));
    else b.setVibrate(new long[]{0,300,100,300});
    return b.build();
  }
  static synchronized void yaz(String s){gunluk.insert(0,new SimpleDateFormat("dd.MM HH:mm:ss",Locale.US).format(new Date())+"  "+s+"\n");if(gunluk.length()>6000)gunluk.setLength(6000);}
  public int onStartCommand(Intent i,int f,int id){
    if(i==null||"DUR".equals(i.getAction())){stopSelf();return START_NOT_STICKY;}
    if(calisiyor)return START_NOT_STICKY;
    calisiyor=true;say=ok=kop=0;startForeground(1,bildirim("olcum","Başlıyor",true));
    kilit=((PowerManager)getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,"gorayda:nabiz");kilit.acquire(6*3600*1000L);
    yaz("Başladı");
    t=new Thread(()->{boolean kopuk=false;long once=0,basi=0;
      while(!Thread.currentThread().isInterrupted()){
        long s=System.currentTimeMillis();if(once>0&&s-once>40000)yaz("Ölçüm boşluğu "+(s-once)/1000+" s");once=s;
        long ms=-1;
        try{HttpURLConnection c=(HttpURLConnection)new URL("https://gorayda.github.io/gorayda-ai/logo.png?t="+s).openConnection();c.setRequestMethod("HEAD");c.setConnectTimeout(6000);c.setReadTimeout(6000);c.setUseCaches(false);if(c.getResponseCode()==200)ms=System.currentTimeMillis()-s;c.disconnect();}catch(Exception e){}
        if(Thread.currentThread().isInterrupted())break;
        say++;NotificationManager n=getSystemService(NotificationManager.class);
        if(ms<0){if(!kopuk){kopuk=true;kop++;basi=s;yaz("KOPTU");n.notify(2,bildirim("uyari","Bağlantı koptu",false));}}
        else{ok++;if(kopuk){kopuk=false;String m="Geri geldi ("+(System.currentTimeMillis()-basi)/1000+" s)";yaz(m);n.notify(2,bildirim("uyari",m,false));}}
        durum=(ms<0?"KOPUK":ms+" ms")+"  |  %"+(ok*100/say)+"  |  kesinti "+kop;
        n.notify(1,bildirim("olcum",durum,true));
        try{Thread.sleep(10000);}catch(InterruptedException e){break;}
      }});
    t.start();return START_NOT_STICKY;
  }
  public void onDestroy(){if(t!=null)t.interrupt();if(kilit!=null&&kilit.isHeld())kilit.release();if(calisiyor)yaz("Durdu");calisiyor=false;}
}
