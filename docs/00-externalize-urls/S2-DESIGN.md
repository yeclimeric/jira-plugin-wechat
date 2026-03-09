# S2-DESIGN

## 1. Architecture Overview
The solution involves introducing a configuration file (`plugin-url-config.properties`) and modifying the `WebUrlEnum` class to read from this file at runtime.

### Data Flow
1.  **Config File**: Stores key-value pairs of URL configurations.
2.  **WebUrlEnum Class**:
    *   **Static Initialization**: Loads the properties file when the class is initialized (after constants).
    *   **Runtime Access**: When `getUrl()` is called, it checks the loaded properties for an override.
    *   **Fallback**: If no property is found, it returns the hardcoded default URL.

## 2. Component Design

### Configuration File (`plugin-url-config.properties`)
Located at the root of the classpath (JAR root).
Keys will correspond to the enum names for simplicity and direct mapping.

Example:
```properties
FEI_SHU_WEB=https://open.feishu.cn/
XIAO_MI_WEB=https://open.f.mioffice.cn/
WE_CHAT_WEB=https://qyapi.weixin.qq.com/
DING_DING_WEB=https://oapi.dingtalk.com/
```

### Class `WebUrlEnum`
**Fields**:
*   `url` (renamed to `defaultUrl` for clarity, or kept as `url` but treated as default).
*   `static Properties properties`: Stores the loaded configuration.

**Methods**:
*   `static { ... }`: Static block to load `plugin-url-config.properties` from classpath.
*   `getUrl()`: Returns `properties.getProperty(this.name(), this.defaultUrl)`.

**Logic**:
1.  The enum constants are initialized with the default hardcoded URLs.
2.  The static block runs, loading the properties file.
3.  `getUrl()` uses the properties to return the configured URL, falling back to the default if not configured.

## 3. Interfaces
No change to the public API (`getUrl()`, `getDefault()`) to ensure backward compatibility with other classes using this enum.

## 4. Exception Handling
*   **File Not Found**: If `plugin-url-config.properties` is missing, catch the exception (or check for null stream) and log/print error, but ensure the application continues using default URLs.
*   **IO Exception**: Catch and log, ensuring defaults are used.
