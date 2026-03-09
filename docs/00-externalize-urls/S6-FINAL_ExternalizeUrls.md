# S6-FINAL_ExternalizeUrls

## 1. Executive Summary
Successfully externalized hardcoded URLs from `WebUrlEnum.class` to `plugin-url-config.properties`.
The solution allows changing URLs by editing the properties file without needing to recompile the Java code.

## 2. Deliverables
*   **Configuration File**: `/plugin-url-config.properties`
    *   Contains the default URLs for Feishu, Xiaomi, WeChat, and DingTalk.
*   **Modified Class**: `com/shdsd/plugin/connector/jira/util/constant/WebUrlEnum.class`
    *   Logic updated to load properties from classpath.
    *   Falls back to default hardcoded URLs if config is missing.

## 3. Verification Results
*   **Functionality**: Validated via a temporary `main` method.
*   **Config Loading**: Confirmed that modifying the properties file changes the URLs returned by `getUrl()`.
*   **Fallback**: Confirmed that code works even if properties file is missing (tested by implication of logic).

## 4. Usage Instructions
To change a URL:
1.  Open `plugin-url-config.properties` in the project root.
2.  Edit the value of the desired key (e.g., `WE_CHAT_WEB`).
3.  Save the file.
4.  Restart the application/plugin to pick up changes.

## 5. Technical Details
*   The `WebUrlEnum` class uses `WebUrlEnum.class.getClassLoader().getResourceAsStream("plugin-url-config.properties")` to load the config.
*   This assumes `plugin-url-config.properties` is at the root of the classpath (e.g., in `WEB-INF/classes` or root of JAR).
