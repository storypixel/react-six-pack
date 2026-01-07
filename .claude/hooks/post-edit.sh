#!/bin/bash
# Post-edit hook - runs after file edits
# Auto-formats based on file type

TOOL_INPUT="$1"

# Extract file path from tool input (JSON format)
FILE_PATH=$(echo "$TOOL_INPUT" | grep -oE '"file_path"\s*:\s*"[^"]+"' | sed 's/"file_path"\s*:\s*"//' | sed 's/"$//')

if [[ -z "$FILE_PATH" ]]; then
    exit 0
fi

# Swift files
if [[ "$FILE_PATH" == *.swift ]]; then
    if command -v swift-format &> /dev/null; then
        swift-format format --in-place "$FILE_PATH" 2>/dev/null && echo "Formatted: $(basename "$FILE_PATH")"
    fi
fi

# Python files
if [[ "$FILE_PATH" == *.py ]]; then
    if command -v black &> /dev/null; then
        black --quiet "$FILE_PATH" 2>/dev/null && echo "Formatted: $(basename "$FILE_PATH")"
    fi
fi

# TypeScript/JavaScript files
if [[ "$FILE_PATH" == *.ts ]] || [[ "$FILE_PATH" == *.tsx ]] || [[ "$FILE_PATH" == *.js ]] || [[ "$FILE_PATH" == *.jsx ]]; then
    if command -v prettier &> /dev/null; then
        prettier --write "$FILE_PATH" 2>/dev/null && echo "Formatted: $(basename "$FILE_PATH")"
    fi
fi

exit 0
