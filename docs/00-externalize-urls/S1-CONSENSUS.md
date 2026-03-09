# S1-CONSENSUS

## 1. Requirements Description
The user needs to externalize hardcoded URLs from `WebUrlEnum.java` into a configuration file to allow modification without recompilation.

## 2. Technical Solution
*   **Configuration File**: Create `plugin-url-config.properties` in the classpath root.
*   **Code Modification**:
    *   Refactor `WebUrlEnum` to load properties from the classpath resource `plugin-url-config.properties`.
    *   Use the loaded properties to initialize the enum values.
    *   Include fallback logic: if property is missing, use the default hardcoded URL.

## 3. Acceptance Criteria
*   `plugin-url-config.properties` file exists with correct URL keys.
*   `WebUrlEnum.class` is updated and compiled successfully.
*   The code logic attempts to load from the properties file first.
*   (Implicit) The plugin works as before but reads from config.

## 4. Boundaries & Limitations
*   We cannot test the full plugin integration (Jira + WeChat) in this environment. We will verify by running a simple main method or unit test that uses the modified `WebUrlEnum` to ensure it loads properties correctly.
