# S3-TASK

## 1. Task Breakdown

### Task 1: Create Configuration File
*   **File**: `plugin-url-config.properties`
*   **Content**: Original URLs from the decompiled source.
*   **Location**: Project root (classpath root).

### Task 2: Implement Modified `WebUrlEnum.java`
*   **Input**: Original source code.
*   **Action**:
    *   Add `java.util.Properties` import.
    *   Add static `properties` field.
    *   Add static initialization block to load `plugin-url-config.properties`.
    *   Modify `getUrl()` to use `properties.getProperty(name(), url)`.
    *   Add a `main` method for verification (optional but recommended for testing before replacing).

### Task 3: Compile and Verify
*   **Action**: Compile `WebUrlEnum.java`.
*   **Command**: `javac -d . WebUrlEnum.java` (assuming correct package structure is maintained).
*   **Verification**: Run the class (if it has a main method) to verify it loads the properties.

### Task 4: Deployment
*   **Action**: Replace the existing `WebUrlEnum.class` with the newly compiled one.
*   **Path**: `com/shdsd/plugin/connector/jira/util/constant/WebUrlEnum.class`.

## 2. Dependencies
*   Task 1 and Task 2 can be done in parallel.
*   Task 3 depends on Task 2.
*   Task 4 depends on Task 3.
