package com.endloop.usage

import android.app.Activity
import android.app.AppOpsManager
import android.app.usage.UsageStats
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.ComponentName
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.graphics.Canvas
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.net.Uri
import android.os.Process
import android.provider.Settings
import android.text.TextUtils
import android.util.Base64
import android.view.Gravity
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import android.os.Handler
import android.os.Looper
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.endloop.accessibility.MoodoAccessibilityService
import java.io.ByteArrayOutputStream

class AppUsageModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private var interventionView: View? = null
    private var interventionWindowManager: WindowManager? = null

    override fun getName(): String = "AppUsageModule"

    @ReactMethod
    fun hasPermission(promise: Promise) {
        val appOps = reactApplicationContext
            .getSystemService(Context.APP_OPS_SERVICE) as? AppOpsManager
            
        if (appOps == null) {
            promise.resolve(false)
            return
        }
        val mode = if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.Q) {
            appOps.unsafeCheckOpNoThrow(
                AppOpsManager.OPSTR_GET_USAGE_STATS,
                Process.myUid(),
                reactApplicationContext.packageName
            )
        } else {
            @Suppress("DEPRECATION")
            appOps.checkOpNoThrow(
                AppOpsManager.OPSTR_GET_USAGE_STATS,
                Process.myUid(),
                reactApplicationContext.packageName
            )
        }
        promise.resolve(mode == AppOpsManager.MODE_ALLOWED)
    }

    @ReactMethod  // ← was missing
    fun openUsageSettings() {
        try {
            val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
            intent.data = Uri.fromParts(
                "package", reactApplicationContext.packageName, null
            )
            val activity = reactApplicationContext.currentActivity
            if (activity != null) {
                activity.startActivity(intent)
            } else {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                reactApplicationContext.startActivity(intent)
            }
        } catch (e: Exception) {
            try {
                val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                reactApplicationContext.startActivity(intent)
            } catch (e2: Exception) {
                val intent = Intent(Settings.ACTION_SETTINGS)
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                reactApplicationContext.startActivity(intent)
            }
        }
    }

    @ReactMethod
    fun openAccessibilitySettings() {
        try {
            val intent = Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            reactApplicationContext.startActivity(intent)
        } catch (e: Exception) {
            val intent = Intent(Settings.ACTION_SETTINGS)
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            reactApplicationContext.startActivity(intent)
        }
    }

    @ReactMethod
    fun hasOverlayPermission(promise: Promise) {
        promise.resolve(Settings.canDrawOverlays(reactApplicationContext))
    }

    @ReactMethod
    fun openOverlaySettings() {
        val intent = Intent(
            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
            Uri.parse("package:${reactApplicationContext.packageName}")
        ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try {
            reactApplicationContext.startActivity(intent)
        } catch (error: Exception) {
            val fallback = Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            reactApplicationContext.startActivity(fallback)
        }
    }

    @ReactMethod
    fun showInterventionOverlay(
        interventionType: String,
        title: String,
        message: String,
        primaryLabel: String,
        secondaryLabel: String,
        primaryAction: String,
        secondaryAction: String,
        promise: Promise
    ) {
        if (!Settings.canDrawOverlays(reactApplicationContext)) {
            promise.reject("OVERLAY_PERMISSION_REQUIRED", "Allow Moodo to display over other apps first.")
            return
        }

        Handler(Looper.getMainLooper()).post {
            try {
                dismissInterventionOverlayView()
                val context = reactApplicationContext
                val windowManager = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
                val density = context.resources.displayMetrics.density
                fun dp(value: Int) = (value * density).toInt()

                val card = LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    setPadding(dp(22), dp(20), dp(22), dp(18))
                    background = GradientDrawable().apply {
                        setColor(Color.rgb(246, 250, 243))
                        cornerRadius = dp(24).toFloat()
                        setStroke(dp(1), Color.rgb(217, 238, 227))
                    }
                    elevation = dp(12).toFloat()
                }
                card.addView(TextView(context).apply {
                    text = title
                    setTextColor(Color.rgb(25, 72, 59))
                    textSize = 21f
                    setTypeface(typeface, android.graphics.Typeface.BOLD)
                }, LinearLayout.LayoutParams(-1, -2))
                card.addView(TextView(context).apply {
                    text = message
                    setTextColor(Color.rgb(83, 110, 97))
                    textSize = 15f
                    setPadding(0, dp(8), 0, dp(16))
                }, LinearLayout.LayoutParams(-1, -2))

                val actionRow = LinearLayout(context).apply {
                    orientation = LinearLayout.HORIZONTAL
                    gravity = Gravity.END
                }
                fun makeAction(label: String, action: String): Button = Button(context).apply {
                    text = label
                    setTextColor(Color.rgb(25, 72, 59))
                    setOnClickListener {
                        dismissInterventionOverlayView()
                        emitInterventionAction(interventionType, action)
                        if (action == "leave_app" || action == "take_break" || action == "back_to_focus") {
                            val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
                                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            context.startActivity(home)
                        } else if (action == "manage_focus") {
                            context.packageManager.getLaunchIntentForPackage(context.packageName)?.let {
                                it.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                                context.startActivity(it)
                            }
                        }
                    }
                }
                actionRow.addView(makeAction(secondaryLabel, secondaryAction))
                actionRow.addView(makeAction(primaryLabel, primaryAction))
                card.addView(actionRow, LinearLayout.LayoutParams(-1, -2))

                val params = WindowManager.LayoutParams(
                    minOf(dp(360), context.resources.displayMetrics.widthPixels - dp(32)),
                    WindowManager.LayoutParams.WRAP_CONTENT,
                    WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                        WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or
                        WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                    PixelFormat.TRANSLUCENT
                ).apply { gravity = Gravity.CENTER }
                interventionView = card
                interventionWindowManager = windowManager
                windowManager.addView(card, params)
                promise.resolve(true)
            } catch (error: Exception) {
                dismissInterventionOverlayView()
                promise.reject("INTERVENTION_OVERLAY_FAILED", error.message, error)
            }
        }
    }

    @ReactMethod
    fun dismissInterventionOverlay() {
        Handler(Looper.getMainLooper()).post { dismissInterventionOverlayView() }
    }

    private fun dismissInterventionOverlayView() {
        val view = interventionView ?: return
        try {
            interventionWindowManager?.removeView(view)
        } catch (_: Exception) {
            // The system may already have removed the overlay window.
        } finally {
            interventionView = null
            interventionWindowManager = null
        }
    }

    private fun emitInterventionAction(type: String, action: String) {
        if (!reactApplicationContext.hasActiveCatalystInstance()) return
        val payload = Arguments.createMap().apply {
            putString("type", type)
            putString("action", action)
        }
        reactApplicationContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit("MoodoInterventionAction", payload)
    }

    @ReactMethod
    fun hasAccessibilityPermission(promise: Promise) {
        try {
            val enabled = Settings.Secure.getInt(
                reactApplicationContext.contentResolver,
                Settings.Secure.ACCESSIBILITY_ENABLED,
                0
            ) == 1
            if (!enabled) {
                promise.resolve(false)
                return
            }

            val enabledServices = Settings.Secure.getString(
                reactApplicationContext.contentResolver,
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
            ) ?: ""
            val splitter = TextUtils.SimpleStringSplitter(':')
            splitter.setString(enabledServices)
            val serviceComponent = ComponentName(
                reactApplicationContext,
                MoodoAccessibilityService::class.java
            )
            val isEnabled = splitter.any { entry ->
                ComponentName.unflattenFromString(entry) == serviceComponent
            }
            promise.resolve(isEnabled)
        } catch (error: Exception) {
            promise.reject("ERROR_ACCESSIBILITY_STATUS", error.message, error)
        }
    }

    @ReactMethod
    fun getForegroundAppPackage(promise: Promise) {
        try {
            if (!isMoodoAccessibilityServiceEnabled()) {
                promise.resolve(null)
                return
            }
            val prefs = reactApplicationContext.getSharedPreferences(
                MoodoAccessibilityService.PREFERENCES,
                Context.MODE_PRIVATE
            )
            val updatedAt = prefs.getLong(MoodoAccessibilityService.KEY_FOREGROUND_UPDATED_AT, 0L)
            if (System.currentTimeMillis() - updatedAt > 30_000L) {
                promise.resolve(null)
                return
            }
            promise.resolve(prefs.getString(MoodoAccessibilityService.KEY_FOREGROUND_PACKAGE, null))
        } catch (error: Exception) {
            promise.reject("ERROR_FOREGROUND_APP", error.message, error)
        }
    }

    private fun isMoodoAccessibilityServiceEnabled(): Boolean {
        if (Settings.Secure.getInt(
                reactApplicationContext.contentResolver,
                Settings.Secure.ACCESSIBILITY_ENABLED,
                0
            ) != 1
        ) return false
        val services = Settings.Secure.getString(
            reactApplicationContext.contentResolver,
            Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
        ) ?: return false
        val splitter = TextUtils.SimpleStringSplitter(':')
        splitter.setString(services)
        val component = ComponentName(reactApplicationContext, MoodoAccessibilityService::class.java)
        return splitter.any { ComponentName.unflattenFromString(it) == component }
    }

    @ReactMethod
    fun getUsageStats(startTime: Double, endTime: Double, includeIcons: Boolean, promise: Promise) {
        try {
            val usageStatsManager = reactApplicationContext
                .getSystemService(Context.USAGE_STATS_SERVICE) as? UsageStatsManager
                ?: throw Exception("UsageStatsManager not available")
                
            val stats = usageStatsManager.queryAndAggregateUsageStats(
                startTime.toLong(), endTime.toLong()
            )
            
            if (stats == null) {
                promise.resolve(Arguments.createArray())
                return
            }
            val packageManager = reactApplicationContext.packageManager
            val resultList = Arguments.createArray()

            for (entry in stats) {
                val usageStat = entry.value
                if (usageStat.totalTimeInForeground <= 0) continue

                // Check if the app has a launcher intent (to avoid reporting background/system services)
                val launchIntent = packageManager.getLaunchIntentForPackage(usageStat.packageName)
                if (launchIntent == null) continue

                val map = Arguments.createMap()
                map.putString("packageName", usageStat.packageName)
                map.putDouble("totalTimeInForeground",
                    usageStat.totalTimeInForeground.toDouble())
                map.putDouble("lastTimeUsed",
                    usageStat.lastTimeUsed.toDouble())

                // App name resolution
                try {
                    val appInfo = packageManager.getApplicationInfo(
                        usageStat.packageName, 0
                    )
                    map.putString("appName",
                        packageManager.getApplicationLabel(appInfo).toString())
                    
                    if (includeIcons) {
                        map.putString("appIcon", getAppIconAsBase64(appInfo.packageName))
                    }
                } catch (e: Exception) {
                    map.putString("appName", usageStat.packageName)
                }

                resultList.pushMap(map)
            }
            promise.resolve(resultList)
        } catch (e: Exception) {
            promise.reject("ERROR_USAGE_STATS", e.message)
        }
    }

    @ReactMethod
    fun getInstalledApps(promise: Promise) {
        try {
            val packageManager = reactApplicationContext.packageManager
            val apps = packageManager.getInstalledApplications(0)
            val resultList = Arguments.createArray()

            for (appInfo in apps) {
                // Check if the app has a launcher intent (it's user-facing)
                val launchIntent = packageManager.getLaunchIntentForPackage(appInfo.packageName)
                if (launchIntent == null) continue

                val map = Arguments.createMap()
                map.putString("packageName", appInfo.packageName)
                map.putString("appName", packageManager.getApplicationLabel(appInfo).toString())
                map.putString("appIcon", getAppIconAsBase64(appInfo.packageName))
                resultList.pushMap(map)
            }
            promise.resolve(resultList)
        } catch (e: Exception) {
            promise.reject("ERROR_GET_APPS", e.message)
        }
    }

    private fun isSystemApp(packageName: String): Boolean {
        return try {
            val appInfo = reactApplicationContext.packageManager
                .getApplicationInfo(packageName, 0)
            (appInfo.flags and ApplicationInfo.FLAG_SYSTEM) != 0
        } catch (e: Exception) {
            true
        }
    }

    private fun getAppIconAsBase64(packageName: String): String? {
        return try {
            val packageManager = reactApplicationContext.packageManager
            val icon: Drawable = packageManager.getApplicationIcon(packageName)
            val bitmap: Bitmap = if (icon is BitmapDrawable) {
                icon.bitmap
            } else {
                val b = Bitmap.createBitmap(
                    icon.intrinsicWidth.coerceAtLeast(1),
                    icon.intrinsicHeight.coerceAtLeast(1),
                    Bitmap.Config.ARGB_8888
                )
                val canvas = Canvas(b)
                icon.setBounds(0, 0, canvas.width, canvas.height)
                icon.draw(canvas)
                b
            }
            val outputStream = ByteArrayOutputStream()
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, outputStream)
            val byteArray = outputStream.toByteArray()
            Base64.encodeToString(byteArray, Base64.NO_WRAP)
        } catch (e: Exception) {
            null
        }
    }
}
