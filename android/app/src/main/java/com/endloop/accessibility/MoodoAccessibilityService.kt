package com.endloop.accessibility

import android.accessibilityservice.AccessibilityService
import android.view.accessibility.AccessibilityEvent

/**
 * Minimal app-awareness service. It records only the package name of the foreground
 * window; it does not request or inspect the window's text, view hierarchy, or content.
 */
class MoodoAccessibilityService : AccessibilityService() {
    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event?.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return

        val packageName = event.packageName?.toString()?.takeIf { it.isNotBlank() } ?: return
        if (packageName == this.packageName) return
        if (packageManager.getLaunchIntentForPackage(packageName) == null) return

        getSharedPreferences(PREFERENCES, MODE_PRIVATE)
            .edit()
            .putString(KEY_FOREGROUND_PACKAGE, packageName)
            .putLong(KEY_FOREGROUND_UPDATED_AT, System.currentTimeMillis())
            .apply()
    }

    override fun onInterrupt() = Unit

    override fun onServiceConnected() {
        super.onServiceConnected()
        getSharedPreferences(PREFERENCES, MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_CONNECTED, true)
            .apply()
    }

    override fun onDestroy() {
        getSharedPreferences(PREFERENCES, MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_CONNECTED, false)
            .apply()
        super.onDestroy()
    }

    companion object {
        const val PREFERENCES = "moodo_accessibility"
        const val KEY_FOREGROUND_PACKAGE = "foreground_package"
        const val KEY_FOREGROUND_UPDATED_AT = "foreground_updated_at"
        const val KEY_CONNECTED = "service_connected"
    }
}
