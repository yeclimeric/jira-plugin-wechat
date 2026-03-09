# S1-ALIGNMENT

## 1. Project Context
The project is a Jira plugin for WeChat integration, provided as an extracted JAR directory.
Current structure is a standard Java classpath layout (e.g., `com/`, `META-INF/`).
The goal is to modify the `WebUrlEnum` class to load URLs from a configuration file instead of hardcoding them.

## 2. Requirements Understanding
*   **Core Requirement**: Externalize hardcoded URLs in `WebUrlEnum.java` to a configuration file.
*   **Constraint**: Changes should allow future modifications via the configuration file without recompilation.
*   **Scope**: Only `WebUrlEnum` class modification.

## 3. Intelligent Decision Strategy
*   **Configuration File**: Since this is a JAR extraction, a properties file placed at the classpath root (project root) is the most standard approach.
    *   File Name: `plugin-url-config.properties`
    *   Format: Standard Java Properties (`key=value`)
*   **Implementation**:
    *   Modify `WebUrlEnum` to load this properties file using `ClassLoader.getResourceAsStream`.
    *   If the property is missing, fallback to the original hardcoded value to ensure backward compatibility and safety.
    *   This approach meets the requirement of "modify config file without recompiling" for future changes.

## 4. Ambiguities & Clarifications
*   **Property File Location**: We assume the root of the extracted directory is the classpath root. Placing the file there should work.
*   **Reloading**: Java `Properties` are loaded once at class initialization. If the file changes *while the application is running*, a restart is usually required unless we implement hot-reloading. Given "Jira plugin", a restart (or disable/enable plugin) is acceptable for config changes. The user asked for "without recompiling", which this solution satisfies.

## 5. Consensus
*   Create `plugin-url-config.properties`.
*   Modify `WebUrlEnum.java` to read from properties.
*   Compile and replace `WebUrlEnum.class`.
